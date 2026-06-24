package org.be.manager.application.mapper;

import lombok.RequiredArgsConstructor;
import org.be.manager.application.dto.response.softgrn.SoftGrnItemDto;
import org.be.manager.application.dto.response.softgrn.SoftGrnRecordDto;
import org.be.manager.application.dto.response.softgrn.SoftGrnReplacementOrderDto;
import org.be.manager.application.dto.response.softgrn.SoftGrnSketchDto;
import org.be.manager.application.dto.response.softgrn.SoftGrnVendorDto;
import org.be.manager.shared.dto.response.UserResponse;
import org.be.manager.application.repository.QCRepository;
import org.be.manager.application.service.QcToReplacementSoftItemsMapper;
import org.be.manager.application.service.interfaces.application.IApplicationService;
import org.be.manager.entity.*;
import org.be.manager.entity.Record;
import org.be.manager.enums.ApplicationStatus;
import org.be.manager.enums.ItemCategory;
import org.be.manager.application.dto.response.softgrn.SoftGrnDetailDto;
import org.be.manager.application.dto.response.softgrn.SoftGrnTableDto;
import org.be.manager.inventory.repository.ItemRepository;
import org.be.manager.application.repository.SoftGrnImportLineRepository;
import org.be.manager.util.CommonUtil;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.UUID;

@Component
@RequiredArgsConstructor
public class SoftGrnMapper {

    private final QCRepository qcRepository;
    private final ItemRepository itemRepository;
    private final SoftGrnImportLineRepository softGrnImportLineRepository;
    private final QcToReplacementSoftItemsMapper qcToReplacementSoftItemsMapper;
    private final IApplicationService applicationService;

    private static final String SOFT_GRN_DESC_PREFIX = "SoftGRN ";

    public SoftGrnDetailDto toDetailResponse(SoftGrn sg) {
        SoftGrnTableDto table = toTableResponse(sg);
        Application app = sg.getApplication();
        String importMarker = SOFT_GRN_DESC_PREFIX + sg.getId();
        SoftGrnReplacementOrderDto replacementOrder = null;
        if (sg.getReplacementOrder() != null) {
            Application replacementOrderApp = sg.getReplacementOrder().getApplication();
            replacementOrder = new SoftGrnReplacementOrderDto(
                    sg.getReplacementOrder().getId(),
                    replacementOrderApp != null && replacementOrderApp.getTitle() != null
                            ? replacementOrderApp.getTitle()
                            : "");
        }
        
        List<Item> importedItems = itemRepository.findByItemDescriptionStartingWithOrderByIdAsc(importMarker);
        List<SoftGrnImportLine> importedLines = softGrnImportLineRepository.findBySoftGrn_IdOrderByIdAsc(sg.getId());
        
        List<SoftGrnItemDto> items;
        QC qc = pickLatestQcWithItems(sg.getId());
        
        if (qc != null && qc.getItems() != null && !qc.getItems().isEmpty()) {
            items = qcToReplacementSoftItemsMapper.mapQcItems(qc, app);
        } else if (!importedLines.isEmpty()) {
            items = mapImportLinesToSoftItems(importedLines, sg);
        } else if (!importedItems.isEmpty()) {
            items = mapImportedItemsToSoftItems(importedItems, sg);
        } else {
            items = List.of();
        }

        return new SoftGrnDetailDto(
                table.getId(),
                replacementOrder,
                table.getTitle(),
                table.getCreatedAt(),
                table.getCreatedBy(),
                table.getRecord(),
                items,
                table.getApplication());
    }

    public SoftGrnTableDto toTableResponse(SoftGrn sg) {
        Application app = sg.getApplication();
        if (app == null) {
            throw new IllegalStateException("SoftGrn " + sg.getId() + " has no application");
        }

        UserResponse createdBy = new UserResponse();
        Users creator = app.getUser();
        if (creator != null) {
            createdBy.setUserId(creator.getId());
            createdBy.setFullName(creator.getFullName() != null ? creator.getFullName() : "");
        } else {
            createdBy.setUserId(null);
            createdBy.setFullName("");
        }

        boolean isQcApproved = false;
        boolean isRoCreated = false;
        boolean isHardGrnCreated = false;
        if (sg.getQc() != null) {
            QC qc = qcRepository.findById(sg.getQc().getId())
                    .orElseThrow(() -> new RuntimeException("QC không tồn tại"));

            isQcApproved = qc.getApplication().getApplicationStatus() == ApplicationStatus.APPROVED;
            isRoCreated = qc.getReplacementOrder() != null;
            isHardGrnCreated = qc.getHardGrn() != null;
        }

        return new SoftGrnTableDto(
                sg.getId(),
                app.getTitle(),
                CommonUtil.toIsoString(app.getCreateAt()),
                createdBy,
                buildRecordPart(resolveRecordFromSoftGrn(sg)),
            applicationService.buildApplicationDto(app),
                sg.getQc() != null,
                isQcApproved,
                isRoCreated,
                isHardGrnCreated
        );
    }

    private SoftGrnRecordDto buildRecordPart(Record record) {
        SoftGrnRecordDto r = new SoftGrnRecordDto();
        if (record == null) {
            r.setRecordId(null);
            r.setRecordTitle("");
            r.setItemCategory(ItemCategory.MATERIAL.name());
            r.setSketch(new SoftGrnSketchDto(null, ""));
            r.setVendor(new SoftGrnVendorDto("", ""));
            r.setPaymentAmount(null);
            return r;
        }
        r.setRecordId(record.getId());
        Application recApp = record.getApplication();
        r.setRecordTitle(recApp != null && recApp.getTitle() != null ? recApp.getTitle() : "");
        r.setItemCategory(record.getRecordItemCategory() != null ? record.getRecordItemCategory().name() : ItemCategory.MATERIAL.name());
        r.setPaymentAmount(recApp != null && recApp.getProposalPayments() != null && !recApp.getProposalPayments().isEmpty()
                ? recApp.getProposalPayments().getFirst().getAmount() : null);

        TechnicalSketch sketch = record.getTechnicalSketch();
        if (sketch != null) {
            r.setSketch(new SoftGrnSketchDto(sketch.getId(), CommonUtil.nvl(sketch.getTechnicalSketchName())));
        } else {
            r.setSketch(new SoftGrnSketchDto(null, ""));
        }

        Subcontractor sc = record.getSubcontractor();
        if (sc != null) {
            r.setVendor(new SoftGrnVendorDto(sc.getId() != null ? sc.getId().toString() : "",
                    sc.getSubcontractorName() != null ? sc.getSubcontractorName() : ""));
        } else if (record.getSupplier() != null) {
            Supplier sup = record.getSupplier();
            r.setVendor(new SoftGrnVendorDto(sup.getId() != null ? sup.getId().toString() : "",
                    sup.getSupplierName() != null ? sup.getSupplierName() : ""));
        } else {
            r.setVendor(new SoftGrnVendorDto("", ""));
        }
        return r;
    }

    private List<SoftGrnItemDto> mapImportedItemsToSoftItems(List<Item> items, SoftGrn sg) {
        Record record = resolveRecordFromSoftGrn(sg);
        TechnicalSketch defaultSketch = record != null ? record.getTechnicalSketch() : null;

        List<SoftGrnItemDto> out = new ArrayList<>();
        for (Item item : items) {
            if (item == null) continue;
            int qty = item.getQuantity() != null ? item.getQuantity() : 0;

            SoftGrnItemDto row = createBaseItemResponse(item, qty);
            row.setItemCategory(item.getItemCategory() != null ? item.getItemCategory().name() : ItemCategory.MATERIAL.name());

            ItemCategory cat = item.getItemCategory();
            if (cat == ItemCategory.PRODUCT || cat == ItemCategory.TEST_PRODUCT) {
                row.setSketch(buildRoSketch(defaultSketch));
            } else {
                row.setFabricCategorySketch(resolveMaterialFabric(item, defaultSketch));
            }
            out.add(row);
        }
        return out;
    }

    private List<SoftGrnItemDto> mapImportLinesToSoftItems(List<SoftGrnImportLine> lines, SoftGrn sg) {
        Record record = resolveRecordFromSoftGrn(sg);
        TechnicalSketch defaultSketch = record != null ? record.getTechnicalSketch() : null;
        List<SoftGrnItemDto> out = new ArrayList<>();
        for (SoftGrnImportLine line : lines) {
            if (line == null) continue;
            Item item = line.getItem();
            int qty = line.getImportedQuantity() != null ? line.getImportedQuantity() : 0;
            double price = line.getUnitPrice() != null ? line.getUnitPrice() : 0.0;

            SoftGrnItemDto row = createBaseItemResponse(item, qty);
            row.setUnitPrice(price);
            row.setCode(CommonUtil.nvl(line.getItemCode()));
            row.setName(CommonUtil.nvl(line.getItemName()));
            row.setSkuCode(CommonUtil.nvl(line.getSkuCode()));
            
            Warehouse warehouse = line.getWarehouse();
            row.setWarehouse(new SoftGrnItemDto.SgiWarehouse(
                    warehouse != null && warehouse.getId() != null ? warehouse.getId().toString() : "",
                    warehouse != null && warehouse.getWarehouseName() != null ? warehouse.getWarehouseName() : ""));

            String itemCategory = line.getItemCategory() != null
                    ? ItemCategory.valueOf(line.getItemCategory()).name()
                    : (item != null && item.getItemCategory() != null ? item.getItemCategory().name() : ItemCategory.MATERIAL.name());
            row.setItemCategory(itemCategory);

            ItemCategory resolvedCategory = ItemCategory.valueOf(itemCategory);
            if (resolvedCategory == ItemCategory.PRODUCT || resolvedCategory == ItemCategory.TEST_PRODUCT) {
                row.setSketch(buildRoSketch(defaultSketch));
            } else {
                row.setFabricCategorySketch(resolveMaterialFabricFromImportLine(line, item, defaultSketch));
            }
            out.add(row);
        }
        return out;
    }

    private SoftGrnItemDto createBaseItemResponse(Item item, int qty) {
        SoftGrnItemDto row = new SoftGrnItemDto();
        row.setItemId(item != null ? item.getId() : null);
        row.setCode(item != null ? CommonUtil.nvl(item.getItemCode()) : "");
        row.setName(item != null ? CommonUtil.nvl(item.getItemName()) : "");
        row.setSkuCode(item != null ? CommonUtil.nvl(item.getSkuCode()) : "");
        row.setImportedQuantity(qty);
        row.setUnitPrice(item != null && item.getWeightedAverage() != null ? item.getWeightedAverage() : 0.0);
        
        if (item != null && item.getWarehouse() != null) {
            Warehouse w = item.getWarehouse();
            row.setWarehouse(new SoftGrnItemDto.SgiWarehouse(
                    w.getId() != null ? w.getId().toString() : "",
                    CommonUtil.nvl(w.getWarehouseName())));
        } else {
            row.setWarehouse(new SoftGrnItemDto.SgiWarehouse("", ""));
        }
        return row;
    }

    private SoftGrnItemDto.SgiSketch buildRoSketch(TechnicalSketch s) {
        if (s == null) return null;
        return new SoftGrnItemDto.SgiSketch(
                s.getId() != null ? s.getId().toString() : "",
                CommonUtil.nvl(s.getTechnicalSketchName()),
                CommonUtil.nvl(s.getQualify()));
    }

    private SoftGrnItemDto.SgiFabricCategorySketch resolveMaterialFabricFromImportLine(
            SoftGrnImportLine line, Item item, TechnicalSketch defaultSketch) {
        if (line != null && line.getFabricCategorySketchId() != null && !line.getFabricCategorySketchId().isBlank()) {
            UUID fromLine = CommonUtil.parseUuid(line.getFabricCategorySketchId());
            SoftGrnItemDto.SgiFabricCategorySketch byId = resolveMaterialFabricByCategoryId(defaultSketch, fromLine);
            if (byId != null) return byId;
        }
        return resolveMaterialFabric(item, defaultSketch);
    }

    private SoftGrnItemDto.SgiFabricCategorySketch resolveMaterialFabric(Item item, TechnicalSketch defaultSketch) {
        UUID fcsId = extractFabricCategoryIdFromItemDescription(item != null ? item.getItemDescription() : null);
        SoftGrnItemDto.SgiFabricCategorySketch byId = resolveMaterialFabricByCategoryId(defaultSketch, fcsId);
        if (byId != null) return byId;
        return resolveMaterialFabricByName(item, defaultSketch);
    }

    private SoftGrnItemDto.SgiFabricCategorySketch resolveMaterialFabricByCategoryId(TechnicalSketch defaultSketch, UUID fabricCategoryId) {
        if (fabricCategoryId == null || defaultSketch == null || defaultSketch.getTechnicalSketchFabrics() == null) return null;
        for (TechnicalSketchFabric tsf : defaultSketch.getTechnicalSketchFabrics()) {
            if (tsf == null || tsf.getFabricCategory() == null || tsf.getFabricCategory().getId() == null) continue;
            if (fabricCategoryId.equals(tsf.getFabricCategory().getId())) {
                return new SoftGrnItemDto.SgiFabricCategorySketch(
                        tsf.getFabricCategory().getId().toString(),
                        CommonUtil.nvl(tsf.getFabricCategory().getFabricCategoryName()),
                        CommonUtil.nvl(tsf.getQualify()));
            }
        }
        return null;
    }

    private SoftGrnItemDto.SgiFabricCategorySketch resolveMaterialFabricByName(Item item, TechnicalSketch defaultSketch) {
        if (item == null || defaultSketch == null || defaultSketch.getTechnicalSketchFabrics() == null) return null;
        String itemName = CommonUtil.normalize(item.getItemName());
        String itemCode = CommonUtil.normalize(item.getItemCode());
        for (TechnicalSketchFabric tsf : defaultSketch.getTechnicalSketchFabrics()) {
            if (tsf == null || tsf.getFabricCategory() == null) continue;
            String fName = CommonUtil.normalize(tsf.getFabricCategory().getFabricCategoryName());
            String fCode = CommonUtil.normalize(tsf.getFabricCategory().getFabricCategoryCode());
            if (isMatch(itemName, fName) || isMatch(itemCode, fCode)) {
                return new SoftGrnItemDto.SgiFabricCategorySketch(
                        tsf.getFabricCategory().getId() != null ? tsf.getFabricCategory().getId().toString() : "",
                        CommonUtil.nvl(tsf.getFabricCategory().getFabricCategoryName()),
                        CommonUtil.nvl(tsf.getQualify()));
            }
        }
        return null;
    }

    private boolean isMatch(String s1, String s2) {
        String c1 = CommonUtil.compact(s1);
        String c2 = CommonUtil.compact(s2);
        return !c1.isBlank() && !c2.isBlank() && (c1.equals(c2) || c1.contains(c2) || c2.contains(c1));
    }

    private UUID extractFabricCategoryIdFromItemDescription(String description) {
        if (description == null || description.isBlank()) return null;
        for (String part : description.split("\\|")) {
            String trimmed = CommonUtil.nvl(part).trim();
            if (trimmed.startsWith("fcs=")) {
                return CommonUtil.parseUuid(trimmed.substring(4).trim());
            }
        }
        return null;
    }

    private Record resolveRecordFromSoftGrn(SoftGrn softGrn) {
        Set<UUID> visitedSoftGrnIds = new HashSet<>();
        SoftGrn current = softGrn;

        while (current != null) {
            UUID currentId = current.getId();
            if (currentId != null && !visitedSoftGrnIds.add(currentId)) {
                return null;
            }

            if (current.getRecord() != null) {
                return current.getRecord();
            }

            ReplacementOrder replacementOrder = current.getReplacementOrder();
            if (replacementOrder == null || replacementOrder.getQc() == null) {
                return null;
            }

            current = replacementOrder.getQc().getSoftGrn();
        }

        return null;
    }

    private QC pickLatestQcWithItems(UUID softGrnId) {
        return qcRepository.findBySoftGrn_Id(softGrnId).stream()
                .filter(q -> q.getItems() != null && !q.getItems().isEmpty())
                .max(Comparator.comparing(q -> q.getApplication() != null && q.getApplication().getCreateAt() != null 
                        ? q.getApplication().getCreateAt() : LocalDateTime.MIN))
                .orElse(null);
    }

}
