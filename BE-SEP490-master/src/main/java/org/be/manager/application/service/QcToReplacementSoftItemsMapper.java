package org.be.manager.application.service;

import lombok.RequiredArgsConstructor;
import org.be.manager.application.dto.response.softgrn.SoftGrnItemDto;
import org.be.manager.application.dto.response.hardgrn.HardGrnSoftItemDto;
import org.be.manager.entity.Application;
import org.be.manager.entity.QC;
import org.be.manager.entity.QCItem;
import org.be.manager.entity.FabricCategory;
import org.be.manager.entity.Record;
import org.be.manager.entity.TechnicalSketch;
import org.be.manager.entity.TechnicalSketchFabric;
import org.be.manager.entity.Warehouse;
import org.be.manager.enums.ItemCategory;
import org.be.manager.inventory.repository.WarehouseRepository;
import org.be.manager.rad.repository.TechnicalSketchFabricRepository;
import org.be.manager.rad.repository.TechnicalSketchRepository;
import org.springframework.stereotype.Component;

import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;

import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.UUID;

/**
 * Map {@link QCItem} (note JSON từ {@link QcApplicationApiService#createFromSoftGrn}) sang DTO dòng hàng.
 * Dùng chung cho QC chi tiết, đơn sản xuất bù, đơn nhập kho cứng.
 */
@Component
@RequiredArgsConstructor
public class QcToReplacementSoftItemsMapper {

    private static final ObjectMapper QC_NOTE_JSON = new ObjectMapper();
    private static final java.util.regex.Pattern EIGHT_HEX_SUFFIX = java.util.regex.Pattern.compile("^(.*)-([0-9a-fA-F]{8})$");

    private final WarehouseRepository warehouseRepository;
    private final TechnicalSketchFabricRepository technicalSketchFabricRepository;
    private final TechnicalSketchRepository technicalSketchRepository;
    private final org.be.manager.application.repository.SoftGrnImportLineRepository softGrnImportLineRepository;
    private final org.be.manager.application.repository.SoftGrnRepository softGrnRepository;

    public List<SoftGrnItemDto> mapQcItems(QC qc, Application application) {
        if (qc == null || qc.getItems() == null || qc.getItems().isEmpty()) {
            return List.of();
        }
        Warehouse wh = application != null ? application.getWarehouse() : null;
        SoftGrnItemDto.SgiWarehouse defaultWh =
                new SoftGrnItemDto.SgiWarehouse(
                        wh != null && wh.getId() != null ? wh.getId().toString() : "",
                        wh != null && wh.getWarehouseName() != null ? wh.getWarehouseName() : "");

        TechnicalSketch defaultSketch = null;
        org.be.manager.entity.Record record = null;
        if (qc.getSoftGrn() != null) {
            record = qc.getSoftGrn().getRecord();
            if (record != null) {
                defaultSketch = firstSketch(record);
            }
        }

        List<org.be.manager.entity.SoftGrnImportLine> importLines = new ArrayList<>();
        if (record != null && record.getId() != null) {
            List<org.be.manager.entity.SoftGrn> sgList = softGrnRepository.findByRecord_IdOrderByApplication_CreateAtAsc(record.getId());
            for (org.be.manager.entity.SoftGrn sg : sgList) {
                importLines.addAll(softGrnImportLineRepository.findBySoftGrn_IdOrderByIdAsc(sg.getId()));
            }
        }
        
        // Safety net: nếu luồng truy vấn theo Biên bản (Record) bị rỗng, ta lấy trực tiếp từ phiếu Soft GRN vừa bị đánh failed
        if (importLines.isEmpty() && qc.getSoftGrn() != null && qc.getSoftGrn().getId() != null) {
            importLines.addAll(softGrnImportLineRepository.findBySoftGrn_IdOrderByIdAsc(qc.getSoftGrn().getId()));
        }

        List<SoftGrnItemDto> out = new ArrayList<>();
        for (QCItem it : qc.getItems()) {
            if (it == null) {
                continue;
            }
            ParsedNote p = parseNote(it.getNote());
            SoftGrnItemDto.SgiWarehouse rowWh = resolveWarehouse(p.wid, defaultWh);

            String code = p.code != null ? p.code : "";
            String name = it.getItemName() != null ? it.getItemName() : "";
            if (code.isEmpty() && name.isEmpty() && p.imp == 0 && p.pass == 0 && p.fail == 0) {
                code = name;
            }
            if (name.isEmpty()) {
                name = code;
            }
            String sku = p.sku != null ? p.sku : name;

            int imp = p.imp;
            int pass = p.pass;
            int fail = p.fail;
            if (imp == 0 && pass == 0 && fail == 0) {
                boolean passed = Boolean.TRUE.equals(it.getIsPassed());
                pass = passed ? 1 : 0;
                fail = passed ? 0 : 1;
            }

            double unitPrice = 0.0;
            
            // Ưu tiên 1: Tìm theo mã SKU
            if (!sku.isBlank()) {
                String searchSku = stripEightHexSuffix(sku.trim());
                for (org.be.manager.entity.SoftGrnImportLine sil : importLines) {
                    String dbSku = sil.getSkuCode() != null ? stripEightHexSuffix(sil.getSkuCode().trim()) : "";
                    if (searchSku.equalsIgnoreCase(dbSku)) {
                        if (sil.getUnitPrice() != null) {
                            unitPrice = sil.getUnitPrice();
                            if (unitPrice > 0.0) break;
                        }
                    }
                }
            }

            // Ưu tiên 2: Tìm theo mã Code (nếu SKU bị trống trong Database cũ)
            if (unitPrice <= 0.0 && !code.isBlank()) {
                String searchCode = stripEightHexSuffix(code.trim());
                for (org.be.manager.entity.SoftGrnImportLine sil : importLines) {
                    String dbCode = sil.getItemCode() != null ? stripEightHexSuffix(sil.getItemCode().trim()) : "";
                    if (searchCode.equalsIgnoreCase(dbCode)) {
                        if (sil.getUnitPrice() != null) {
                            unitPrice = sil.getUnitPrice();
                            if (unitPrice > 0.0) break;
                        }
                    }
                }
            }

            UUID actualItemId = null;
            // Ưu tiên 3: Tìm theo ItemId trong danh sách importLines của Record hiện tại
            if (p.iid != null && !p.iid.isBlank()) {
                try {
                    actualItemId = UUID.fromString(p.iid.trim());
                    if (unitPrice <= 0.0) {
                        for (org.be.manager.entity.SoftGrnImportLine sil : importLines) {
                            if (sil.getItem() != null && sil.getItem().getId().equals(actualItemId)) {
                                if (sil.getUnitPrice() != null) {
                                    unitPrice = sil.getUnitPrice();
                                    if (unitPrice > 0.0) break;
                                }
                            }
                        }
                    }
                } catch (IllegalArgumentException ignored) {}
            }

            // Ưu tiên 3.5: Tìm theo Tên (nếu các cách trên đều không tìm thấy giá)
            if (unitPrice <= 0.0 && !name.isBlank()) {
                for (org.be.manager.entity.SoftGrnImportLine sil : importLines) {
                    String dbName = sil.getItemName() != null ? sil.getItemName().trim() : "";
                    if (name.equalsIgnoreCase(dbName)) {
                        if (sil.getUnitPrice() != null) {
                            unitPrice = sil.getUnitPrice();
                            if (unitPrice > 0.0) break;
                        }
                    }
                }
            }
            
            // Ưu tiên 4 (Ultimate Fallback): Tìm toàn cục theo các trường có sẵn
            if (unitPrice <= 0.0) {
                if (actualItemId != null) {
                    List<org.be.manager.entity.SoftGrnImportLine> allItemLines = softGrnImportLineRepository.findByItem_Id(actualItemId);
                    if (allItemLines != null) {
                        for (org.be.manager.entity.SoftGrnImportLine sil : allItemLines) {
                            if (sil.getUnitPrice() != null && sil.getUnitPrice() > 0.0) {
                                unitPrice = sil.getUnitPrice();
                                break;
                            }
                        }
                    }
                }
            }

            SoftGrnItemDto row = new SoftGrnItemDto();
            row.setItemId(actualItemId);
            row.setImageUrl("");
            row.setCode(code.isEmpty() ? name : code);
            row.setName(name);
            row.setSkuCode(sku);
            row.setImportedQuantity(imp);
            row.setPassedQuantity(pass);
            row.setFailedQuantity(fail);
            row.setUnitPrice(unitPrice);
            row.setWarehouse(rowWh);
            row.setItemCategory(toDisplayCategory(it.getType()));
            row.setNote(resolveUserNote(it, p));

            applyQualifyAndSketch(row, it, p, defaultSketch);
            out.add(row);
        }
        return out;
    }

    public List<HardGrnSoftItemDto> mapQcItemsForHardGrn(QC qc, Application application) {
        List<SoftGrnItemDto> source = mapQcItems(qc, application);
        List<HardGrnSoftItemDto> result = new ArrayList<>();
        for (SoftGrnItemDto row : source) {
            if (row == null) {
                continue;
            }
            if (isTestCategory(row.getItemCategory())) {
                continue;
            }

            HardGrnSoftItemDto.HardGrnWarehouse warehouse = null;
            if (row.getWarehouse() != null) {
                warehouse =
                        new HardGrnSoftItemDto.HardGrnWarehouse(
                                row.getWarehouse().getWarehouseId(),
                                row.getWarehouse().getWarehouseName());
            }

            HardGrnSoftItemDto.HardGrnFabricCategorySketch fabricCategorySketch = null;
            if (row.getFabricCategorySketch() != null) {
                fabricCategorySketch =
                        new HardGrnSoftItemDto.HardGrnFabricCategorySketch(
                                row.getFabricCategorySketch().getFabricCategoryId(),
                                row.getFabricCategorySketch().getFabricCategoryName(),
                                row.getFabricCategorySketch().getFabricCategoryQualify());
            }

            HardGrnSoftItemDto.HardGrnSketch sketch = null;
            if (row.getSketch() != null) {
                sketch =
                        new HardGrnSoftItemDto.HardGrnSketch(
                                row.getSketch().getSketchId(),
                                row.getSketch().getSketchName(),
                                row.getSketch().getSketchQualify());
            }

            result.add(
                    new HardGrnSoftItemDto(
                            row.getItemId(),
                            row.getImageUrl(),
                            row.getCode(),
                            row.getName(),
                            row.getSkuCode(),
                            row.getImportedQuantity(),
                            row.getPassedQuantity(),
                            row.getFailedQuantity(),
                            row.getUnitPrice(),
                            warehouse,
                            row.getItemCategory(),
                            row.getNote(),
                            fabricCategorySketch,
                            sketch));
        }
        return result;
    }

    private static String toDisplayCategory(ItemCategory type) {
        return type != null ? type.name() : ItemCategory.MATERIAL.name();
    }

    /**
     * Đánh giá (qualify): vật liệu từ {@code fcs} → TechnicalSketchFabric; sản phẩm từ {@code sid} hoặc bản vẽ mặc định của biên bản.
     */
    private void applyQualifyAndSketch(
            SoftGrnItemDto row,
            QCItem it,
            ParsedNote p,
            TechnicalSketch defaultSketch) {
        row.setFabricCategorySketch(null);
        row.setSketch(null);
        ItemCategory category = it.getType() != null ? it.getType() : ItemCategory.MATERIAL;

        if (category == ItemCategory.MATERIAL || category == ItemCategory.TEST_MATERIAL) {
            if (p.fcs == null || p.fcs.isBlank()) {
                resolveByItemHints(row, it, p, defaultSketch);
                return;
            }
            try {
                UUID rawId = UUID.fromString(p.fcs.trim());
                technicalSketchFabricRepository
                        .findById(rawId)
                        .ifPresentOrElse(
                                tsf -> row.setFabricCategorySketch(buildFabricCategorySketch(tsf)),
                                () -> resolveByFabricCategoryId(row, rawId, defaultSketch));
            } catch (IllegalArgumentException ignored) {
                // UUID không hợp lệ
                resolveByItemHints(row, it, p, defaultSketch);
            }
            return;
        }

        if (category == ItemCategory.PRODUCT || category == ItemCategory.TEST_PRODUCT) {
            TechnicalSketch sk = null;
            if (p.sid != null && !p.sid.isBlank()) {
                try {
                    sk =
                            technicalSketchRepository
                                    .findById(UUID.fromString(p.sid.trim()))
                                    .orElse(null);
                } catch (IllegalArgumentException ignored) {
                    // bỏ qua
                }
            }
            if (sk == null) {
                sk = defaultSketch;
            }
            if (sk != null) {
                row.setSketch(
                        new SoftGrnItemDto.SgiSketch(
                                sk.getId() != null ? sk.getId().toString() : "",
                                sk.getTechnicalSketchName() != null
                                        ? sk.getTechnicalSketchName()
                                        : "",
                                sk.getQualify() != null ? sk.getQualify() : ""));
            }
        }
    }

    private static SoftGrnItemDto.SgiFabricCategorySketch buildFabricCategorySketch(
            TechnicalSketchFabric tsf) {
        FabricCategory fc = tsf.getFabricCategory();
        return new SoftGrnItemDto.SgiFabricCategorySketch(
                fc != null && fc.getId() != null ? fc.getId().toString() : "",
                fc != null && fc.getFabricCategoryName() != null ? fc.getFabricCategoryName() : "",
                tsf.getQualify() != null ? tsf.getQualify() : "");
    }

    /**
     * FE có thể gửi fcs theo fabricCategoryId (thay vì technicalSketchFabricId).
     * Khi không tìm thấy theo TechnicalSketchFabric.id, fallback theo fabricCategory.id trong sketch mặc định.
     */
    private static void resolveByFabricCategoryId(
            SoftGrnItemDto row,
            UUID fabricCategoryId,
            TechnicalSketch defaultSketch) {
        if (defaultSketch == null || defaultSketch.getTechnicalSketchFabrics() == null) {
            return;
        }
        for (TechnicalSketchFabric tsf : defaultSketch.getTechnicalSketchFabrics()) {
            if (tsf == null || tsf.getFabricCategory() == null || tsf.getFabricCategory().getId() == null) {
                continue;
            }
            if (fabricCategoryId.equals(tsf.getFabricCategory().getId())) {
                row.setFabricCategorySketch(buildFabricCategorySketch(tsf));
                return;
            }
        }
    }

    private static void resolveByItemHints(
            SoftGrnItemDto row,
            QCItem item,
            ParsedNote parsed,
            TechnicalSketch defaultSketch) {
        if (item == null || defaultSketch == null || defaultSketch.getTechnicalSketchFabrics() == null) {
            return;
        }
        String itemName = normalize(item.getItemName());
        String noteCode = parsed != null ? normalize(parsed.code) : "";
        String noteSku = parsed != null ? normalize(parsed.sku) : "";
        String itemNameCompact = compact(itemName);
        String noteCodeCompact = compact(noteCode);
        String noteSkuCompact = compact(noteSku);
        for (TechnicalSketchFabric tsf : defaultSketch.getTechnicalSketchFabrics()) {
            if (tsf == null || tsf.getFabricCategory() == null) {
                continue;
            }
            String fabricName = normalize(tsf.getFabricCategory().getFabricCategoryName());
            String fabricCode = normalize(tsf.getFabricCategory().getFabricCategoryCode());
            String fabricNameCompact = compact(fabricName);
            String fabricCodeCompact = compact(fabricCode);
            boolean nameMatch =
                    !itemNameCompact.isBlank()
                            && !fabricNameCompact.isBlank()
                            && (itemNameCompact.equals(fabricNameCompact)
                                    || itemNameCompact.contains(fabricNameCompact)
                                    || fabricNameCompact.contains(itemNameCompact));
            boolean codeMatch =
                    !noteCodeCompact.isBlank()
                            && !fabricCodeCompact.isBlank()
                            && (noteCodeCompact.equals(fabricCodeCompact)
                                    || noteCodeCompact.contains(fabricCodeCompact)
                                    || fabricCodeCompact.contains(noteCodeCompact));
            boolean skuFallbackMatch =
                    !noteSkuCompact.isBlank()
                            && !fabricCodeCompact.isBlank()
                            && noteSkuCompact.equals(fabricCodeCompact);
            if (nameMatch || codeMatch || skuFallbackMatch) {
                row.setFabricCategorySketch(buildFabricCategorySketch(tsf));
                return;
            }
        }
    }

    private static String normalize(String value) {
        return value == null ? "" : value.trim().toLowerCase();
    }

    private static String compact(String value) {
        if (value == null || value.isBlank()) {
            return "";
        }
        return value.replaceAll("[^a-z0-9]", "");
    }

    private SoftGrnItemDto.SgiWarehouse resolveWarehouse(
            String warehouseId, SoftGrnItemDto.SgiWarehouse fallback) {
        if (warehouseId == null || warehouseId.isBlank()) {
            return fallback;
        }
        try {
            UUID wid = UUID.fromString(warehouseId.trim());
            return warehouseRepository
                    .findById(wid)
                    .map(
                            w ->
                                    new SoftGrnItemDto.SgiWarehouse(
                                            w.getId().toString(),
                                            w.getWarehouseName() != null
                                                    ? w.getWarehouseName()
                                                    : ""))
                    .orElse(fallback);
        } catch (IllegalArgumentException e) {
            return fallback;
        }
    }

    /**
     * Note lưu JSON từ QC (imp/pass/fail/…). Dùng Jackson thay regex để tránh lệch với ký tự BOM,
     * khoảng trắng, escape Unicode.
     */
    private static ParsedNote parseNote(String note) {
        if (note == null || note.isBlank()) {
            return ParsedNote.empty();
        }
        String trimmed = stripUtf8Bom(note.trim());
        if (!trimmed.startsWith("{")) {
            ParsedNote p = ParsedNote.empty();
            p.unote = trimmed;
            return p;
        }
        try {
            JsonNode root = QC_NOTE_JSON.readTree(trimmed);
            ParsedNote p = new ParsedNote();
            p.imp = pickInt(root, "imp", "importedQuantity");
            p.pass = pickInt(root, "pass", "passedQuantity");
            p.fail = pickInt(root, "fail", "failedQuantity");
            p.code = pickText(root, "code");
            p.sku = pickText(root, "sku", "skuCode");
            p.wid = pickText(root, "wid", "warehouseId");
            p.iid = pickText(root, "iid", "itemId");
            p.unote = pickText(root, "unote", "note");
            p.fcs = pickText(root, "fcs", "fabricCategorySketchId");
            p.sid = pickText(root, "sid", "sketchId");
            return p;
        } catch (Exception e) {
            ParsedNote p = ParsedNote.empty();
            p.unote = trimmed;
            return p;
        }
    }

    private static int pickInt(JsonNode root, String... keys) {
        for (String key : keys) {
            JsonNode node = root.path(key);
            if (!node.isMissingNode() && !node.isNull()) {
                return node.asInt(0);
            }
        }
        return 0;
    }

    private static String pickText(JsonNode root, String... keys) {
        for (String key : keys) {
            JsonNode node = root.path(key);
            if (!node.isMissingNode() && !node.isNull()) {
                String text = QC_NOTE_JSON.convertValue(node, String.class);
                if (text != null && !text.isBlank()) {
                    return text;
                }
            }
        }
        return "";
    }

    private static String resolveUserNote(QCItem item, ParsedNote parsed) {
        if (parsed.unote != null && !parsed.unote.isBlank()) {
            return parsed.unote;
        }
        if (item.getNote() != null && !item.getNote().isBlank() && !item.getNote().trim().startsWith("{")) {
            return item.getNote().trim();
        }
        return "";
    }

    private static String stripUtf8Bom(String s) {
        if (!s.isEmpty() && s.charAt(0) == '\uFEFF') {
            return s.substring(1);
        }
        return s;
    }

    private static TechnicalSketch firstSketch(Record record) {
        return record.getTechnicalSketch();
    }

    private static final class ParsedNote {
        int imp;
        int pass;
        int fail;
        String code;
        String sku;
        String wid;
        String iid;
        String unote;
        /** UUID TechnicalSketchFabric — QC encode {@code fcs}. */
        String fcs;
        /** UUID TechnicalSketch — QC encode {@code sid}. */
        String sid;

        static ParsedNote empty() {
            return new ParsedNote();
        }
    }

    private static String stripEightHexSuffix(String value) {
        if (value == null) {
            return "";
        }
        String trimmed = value.trim();
        java.util.regex.Matcher matcher = EIGHT_HEX_SUFFIX.matcher(trimmed);
        if (matcher.matches() && matcher.group(1) != null && !matcher.group(1).isBlank()) {
            return matcher.group(1).trim();
        }
        return trimmed;
    }

    private static boolean isTestCategory(String rawCategory) {
        if (rawCategory == null || rawCategory.isBlank()) {
            return false;
        }
        try {
            ItemCategory category = ItemCategory.valueOf(rawCategory.trim().toUpperCase(Locale.ROOT));
            return category == ItemCategory.TEST_MATERIAL || category == ItemCategory.TEST_PRODUCT;
        } catch (IllegalArgumentException ex) {
            return false;
        }
    }
}
