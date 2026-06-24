package org.be.manager.application.service.impl.softgrn;

import lombok.RequiredArgsConstructor;
import org.be.manager.application.dto.request.application.ApplicationRequest;
import org.be.manager.application.repository.RecordRepository;
import org.be.manager.application.repository.ReplacementOrderRepository;
import org.be.manager.application.repository.QCRepository;
import org.be.manager.application.repository.SoftGrnRepository;
import org.be.manager.application.service.interfaces.application.IApplicationDomainService;
import org.be.manager.entity.*;
import org.be.manager.entity.Record;
import org.be.manager.enums.ApplicationStatus;
import org.be.manager.enums.ApplicationType;
import org.be.manager.enums.ItemCategory;
import org.be.manager.enums.ItemStatus;
import org.be.manager.application.dto.request.softgrn.BaseSoftGrnItemRequest;
import org.be.manager.application.dto.request.softgrn.CreateSoftGrnRequest;
import org.be.manager.application.dto.request.softgrn.CreateSoftGrnItemRequest;
import org.be.manager.application.dto.request.softgrn.UpdateSoftGrnRequest;
import org.be.manager.inventory.repository.ItemRepository;
import org.be.manager.application.repository.SoftGrnImportLineRepository;
import org.be.manager.inventory.repository.WarehouseRepository;
import org.be.manager.application.dto.response.softgrn.SoftGrnDetailDto;
import org.be.manager.application.dto.response.softgrn.SoftGrnRecordDto;
import org.be.manager.application.dto.response.softgrn.SoftGrnSummaryDto;
import org.be.manager.application.dto.response.softgrn.SoftGrnTableDto;
import org.be.manager.application.mapper.SoftGrnMapper;
import org.be.manager.application.service.interfaces.softgrn.ISoftGrnDomainService;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.util.CommonUtil;
import org.be.manager.application.exception.ApplicationErrorCode;
import org.be.manager.exception.AppException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;

import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Service
@RequiredArgsConstructor
public class SoftGrnDomainService implements ISoftGrnDomainService {

    private static final ObjectMapper QC_NOTE_JSON = new ObjectMapper();
    private static final String SOFT_GRN_DESC_PREFIX = "SoftGRN ";
    private static final Pattern EIGHT_HEX_SUFFIX = Pattern.compile("^(.*)-([0-9a-fA-F]{8})$");
    private static final EnumSet<ApplicationStatus> SKU_RELEASED_STATUSES =
            EnumSet.of(ApplicationStatus.REJECTED, ApplicationStatus.CANCELLED);

    private final SoftGrnRepository softGrnRepository;
    private final QCRepository qcRepository;
    private final RecordRepository recordRepository;
    private final ReplacementOrderRepository replacementOrderRepository;
    private final IApplicationDomainService applicationService;
    private final ItemRepository itemRepository;
    private final WarehouseRepository warehouseRepository;

    @Override
    public void requireSoftGrnApproved(org.be.manager.entity.SoftGrn softGrn) {
        if (softGrn == null) {
            throw new AppException(ApplicationErrorCode.SOFT_GRN_NOT_FOUND, "Không tìm thấy Soft GRN");
        }
        org.be.manager.entity.Application app = softGrn.getApplication();
        if (app == null) {
            throw new AppException(ApplicationErrorCode.SOFT_GRN_NO_APPLICATION, "Soft GRN không gắn Application");
        }
        if (app.getApplicationStatus() != org.be.manager.enums.ApplicationStatus.APPROVED) {
            throw new AppException(ApplicationErrorCode.SOFT_GRN_NOT_APPROVED,
                    "Đơn nhập kho mềm (Soft GRN) phải được duyệt (APPROVED) trước khi thực hiện thao tác này");
        }
    }

    @Override
    @Transactional(readOnly = true)
    public void ensureSkuAvailableForFlow(String skuCode, UUID currentSoftGrnId) {
        String normalizedSku = CommonUtil.normalize(skuCode);
        if (normalizedSku.isBlank()) {
            return;
        }
        boolean reserved =
                softGrnImportLineRepository.existsReservedSkuInOtherFlows(
                        normalizedSku,
                        SKU_RELEASED_STATUSES,
                        currentSoftGrnId);
        if (reserved) {
            throw new AppException(
                    ApplicationErrorCode.SOFT_GRN_SKU_UNIQUE_FAILED,
                    "SKU đã được giữ bởi một Soft GRN đang hoạt động. Vui lòng dùng SKU khác.");
        }
    }

    private final SoftGrnImportLineRepository softGrnImportLineRepository;
    private final SoftGrnMapper softGrnMapper;


    @Transactional(readOnly = true)
    public List<SoftGrnTableDto> listAll(String titleFilter) {
        List<SoftGrnTableDto> mapped =
                softGrnRepository.findAll().stream()
                        .map(softGrnMapper::toTableResponse)
                        .collect(Collectors.toList());
        if (titleFilter != null && !titleFilter.isBlank()) {
            String q = titleFilter.trim().toLowerCase(Locale.ROOT);
            mapped =
                    mapped.stream()
                            .filter(
                                    r ->
                                            r.getTitle() != null
                                                    && r.getTitle()
                                                            .toLowerCase(Locale.ROOT)
                                                            .contains(q))
                            .collect(Collectors.toList());
        }
        mapped.sort(
                Comparator.comparing(
                        SoftGrnTableDto::getCreatedAt,
                        Comparator.nullsLast(Comparator.reverseOrder())));
        return mapped;
    }

    @Override
    @Transactional(readOnly = true)
    public List<SoftGrnSummaryDto> getSoftGrnSummariesForQcCreate() {
        return listAll(null).stream()
                .filter(this::isAvailableForQc)
                .map(this::toSoftGrnSummary)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<SoftGrnSummaryDto> getSoftGrnSummariesForReplacementOrderCreate() {
        return listAll(null).stream()
                .filter(this::isAvailableForReplacementOrderCreate)
                .filter(softGrn -> hasAnyFailedQuantity(softGrn.getId()))
                .map(this::toSoftGrnSummary)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<SoftGrnSummaryDto> getSoftGrnSummariesForHardGrnCreate() {
        return listAll(null).stream()
                .filter(this::isAvailableForHardGrnCreate)
                .filter(softGrn -> hasAnyPassedQuantity(softGrn.getId()))
                .map(this::toSoftGrnSummary)
                .toList();
    }

    private boolean hasAnyPassedQuantity(UUID softGrnId) {
        return hasAnyQuantity(softGrnId, true);
    }

    private boolean hasAnyFailedQuantity(UUID softGrnId) {
        return hasAnyQuantity(softGrnId, false);
    }

    private boolean hasAnyQuantity(UUID softGrnId, boolean usePassedQuantity) {
        if (softGrnId == null) {
            return false;
        }

        List<QC> qcs = qcRepository.findBySoftGrn_Id(softGrnId);
        for (QC qc : qcs) {
            if (qc == null || qc.getItems() == null) {
                continue;
            }

            for (QCItem qcItem : qc.getItems()) {
                JsonNode root = parseQcNote(qcItem.getNote());
                int quantity = usePassedQuantity
                        ? pickInt(root, "pass", "passedQuantity")
                        : pickInt(root, "fail", "failedQuantity");
                if (quantity > 0) {
                    return true;
                }
            }
        }
        return false;
    }

    @Transactional(readOnly = true)
    public SoftGrnDetailDto getById(UUID id) {
        SoftGrn sg =
            softGrnRepository
                .findById(id)
                .orElseThrow(
                    () ->
                        new AppException(
                            ApplicationErrorCode.SOFT_GRN_NOT_FOUND,
                            "Không tìm thấy Soft GRN"));
        return softGrnMapper.toDetailResponse(sg);
    }

    @Transactional(readOnly = true)
    public SoftGrnDetailDto viewDetailSoftGrnByApplicationId(UUID id) {
        SoftGrn sg =
                softGrnRepository
                        .findByApplicationId(id)
                        .orElseThrow(
                                () ->
                                        new AppException(
                                                ApplicationErrorCode.SOFT_GRN_NOT_FOUND,
                                                "Không tìm thấy Soft GRN"));
        return softGrnMapper.toDetailResponse(sg);
    }

    @Override
    @Transactional(readOnly = true)
    public void checkUpdate(UUID id) {
        SoftGrn sg = softGrnRepository.findById(id)
                .orElseThrow(() -> new AppException(ApplicationErrorCode.SOFT_GRN_NOT_FOUND, "Không tìm thấy Soft GRN"));
        Application app = sg.getApplication();
        if (app == null) {
            throw new AppException(ApplicationErrorCode.SOFT_GRN_NO_APPLICATION, "Soft GRN không gắn Application");
        }
        if (app.getApplicationStatus() != ApplicationStatus.REJECTED) {
            throw new AppException(ApplicationErrorCode.SOFT_GRN_UPDATE_NOT_REJECTED, "Chỉ có thể cập nhật Soft GRN khi trạng thái là REJECTED");
        }
    }

    @Override
    @Transactional
    public CreateUpdateResponse update(UUID id, UpdateSoftGrnRequest request) {
        checkUpdate(id);

        SoftGrn sg = softGrnRepository.findById(id)
                .orElseThrow(() -> new AppException(ApplicationErrorCode.SOFT_GRN_NOT_FOUND, "Không tìm thấy Soft GRN"));

        Application app = sg.getApplication();
        if (app == null) {
            throw new AppException(ApplicationErrorCode.SOFT_GRN_NO_APPLICATION, "Soft GRN không gắn Application");
        }

        String normalizedTitle = request.getTitle() != null ? request.getTitle().trim() : "";
        if (normalizedTitle.isBlank()) {
            throw new AppException(ApplicationErrorCode.SOFT_GRN_TITLE_EMPTY, "title không được để trống");
        }
        app.setTitle(normalizedTitle);

        // 1. Clear old lines
        softGrnImportLineRepository.deleteAll(softGrnImportLineRepository.findBySoftGrn_IdOrderByIdAsc(id));

        // 2. Persist new lines
        List<? extends BaseSoftGrnItemRequest> lines = resolveUpdateLines(request);
        persistImportLines(lines, id);

        // 3. Resubmit
        applicationService.resubmitApplication(app.getId());

        return new CreateUpdateResponse(id);
    }

    @Override
    @Transactional
    public CreateUpdateResponse approve(UUID id, String comment) {
        SoftGrn sg = softGrnRepository.findById(id)
                .orElseThrow(() -> new AppException(ApplicationErrorCode.SOFT_GRN_NOT_FOUND, "Không tìm thấy Soft GRN"));
        Application app = sg.getApplication();
        if (app == null) {
            throw new AppException(ApplicationErrorCode.SOFT_GRN_NO_APPLICATION, "Soft GRN không gắn Application");
        }
        applicationService.approveApplication(app.getId(), comment);
        return new CreateUpdateResponse(id);
    }

    @Override
    @Transactional
    public CreateUpdateResponse reject(UUID id, String comment) {
        SoftGrn sg = softGrnRepository.findById(id)
                .orElseThrow(() -> new AppException(ApplicationErrorCode.SOFT_GRN_NOT_FOUND, "Không tìm thấy Soft GRN"));
        Application app = sg.getApplication();
        if (app == null) {
            throw new AppException(ApplicationErrorCode.SOFT_GRN_NO_APPLICATION, "Soft GRN không gắn Application");
        }
        applicationService.rejectApplication(app.getId(), comment);
        return new CreateUpdateResponse(id);
    }

    private boolean isAvailableForQc(SoftGrnTableDto softGrn) {
        return softGrn != null
                && softGrn.getApplication() != null
                && softGrn.getApplication().getApplicationStatus() == ApplicationStatus.APPROVED
                && !softGrn.isQcCreated();
    }

    private boolean isAvailableForReplacementOrderCreate(SoftGrnTableDto softGrn) {
        return softGrn != null
                && softGrn.getApplication() != null
                && softGrn.getApplication().getApplicationStatus() == ApplicationStatus.APPROVED
                && softGrn.isQcCreated()
                && softGrn.isQcApproved()
                && !softGrn.isRoCreated();
    }

    private boolean isAvailableForHardGrnCreate(SoftGrnTableDto softGrn) {
        if (softGrn == null) return false;
        SoftGrnRecordDto rec = softGrn.getRecord();
        if (rec != null && isTestCategory(rec.getItemCategory())) {
            return false;
        }
        return softGrn.getApplication() != null
                && softGrn.getApplication().getApplicationStatus() == ApplicationStatus.APPROVED
                && softGrn.isQcCreated()
                && softGrn.isQcApproved()
                && !softGrn.isHardGrnCreated();
    }

    private SoftGrnSummaryDto toSoftGrnSummary(SoftGrnTableDto softGrn) {
        return new SoftGrnSummaryDto(
                softGrn.getId(),
                softGrn.getTitle(),
                softGrn.getApplication() != null ? softGrn.getApplication().getApplicationStatus() : null,
                softGrn.isQcCreated(),
                softGrn.isQcApproved(),
                softGrn.isRoCreated(),
                softGrn.isHardGrnCreated());
    }

    @Override
    @Transactional
    public CreateUpdateResponse create(CreateSoftGrnRequest request) {
        Record record =
                recordRepository
                        .findById(request.getRecordId())
                        .orElseThrow(
                                () ->
                                        new AppException(
                                                ApplicationErrorCode.RECORD_NOT_FOUND,
                                                "Không tìm thấy biên bản (record)"));

        boolean fromReplacementOrder = request.getReplacementOrderId() != null;
    ReplacementOrder replacementOrder = null;
    if (fromReplacementOrder) {
        replacementOrder =
            replacementOrderRepository
                .findById(request.getReplacementOrderId())
                .orElseThrow(
                    () ->
                        new AppException(
                            ApplicationErrorCode.SOFT_GRN_REPLACEMENT_ORDER_NOT_FOUND,
                            "Không tìm thấy đơn sản xuất bù"));

        if (softGrnRepository.existsByReplacementOrder_Id(replacementOrder.getId())) {
        throw new AppException(
            ApplicationErrorCode.SOFT_GRN_REPLACEMENT_ORDER_ALREADY_USED,
            "Đơn sản xuất bù này đã được dùng để tạo Soft GRN");
        }
    }

        if (!fromReplacementOrder && record.getSoftGrns() != null && !record.getSoftGrns().isEmpty()) {
            throw new AppException(
                    ApplicationErrorCode.SOFT_GRN_ALREADY_EXISTS,
                    "Biên bản này đã có Soft GRN");
        }

        Application recordApplication = record.getApplication();
        if (recordApplication == null) {
            throw new AppException(
                    ApplicationErrorCode.SOFT_GRN_RECORD_NO_APPLICATION,
                    "Biên bản không gắn Application");
        }
        if (recordApplication.getApplicationStatus() != ApplicationStatus.APPROVED) {
            throw new AppException(
                    ApplicationErrorCode.SOFT_GRN_RECORD_NOT_APPROVED,
                    "Biên bản (inventory record) phải được BOD duyệt (Application APPROVED) trước khi tạo Soft GRN");
        }

        List<? extends BaseSoftGrnItemRequest> lines = resolveCreateLines(request);
        if (lines.isEmpty()) {
            throw new AppException(
                    ApplicationErrorCode.SOFT_GRN_ITEMS_EMPTY,
                    "Danh sách hàng hóa không được để trống");
        }

        String normalizedTitle = request.getTitle() != null ? request.getTitle().trim() : "";
        if (normalizedTitle.isBlank()) {
            throw new AppException(ApplicationErrorCode.SOFT_GRN_TITLE_EMPTY, "title không được để trống");
        }
        Application application;
        try {
            application =
                    applicationService.createApplication(
                            new ApplicationRequest(normalizedTitle, ApplicationType.SOFT_GRN),
                            fromReplacementOrder);
        } catch (RuntimeException ex) {
            if (!fromReplacementOrder || !isDuplicateApplicationTitleTypeError(ex)) {
                throw ex;
            }
            application =
                    applicationService.createApplication(
                            new ApplicationRequest(buildReplacementSoftGrnTitle(normalizedTitle), ApplicationType.SOFT_GRN),
                            true);
        }

        SoftGrn sg = new SoftGrn();
        sg.setApplication(application);
        sg.setRecord(record);
        if (fromReplacementOrder) {
            sg.setReplacementOrder(replacementOrder);
        }
        SoftGrn saved = softGrnRepository.save(sg);
        persistImportLines(lines, saved.getId());

        applicationService.createLog(
                application,
                "CREATE_SOFT_GRN",
                null,
                application.getApplicationStatus() != null
                        ? application.getApplicationStatus().name()
                        : null,
                "Tạo đơn nhập kho mềm thành công",
                1,
                true,
                false
        );

        return new CreateUpdateResponse(saved.getId());
    }

    private List<? extends BaseSoftGrnItemRequest> resolveCreateLines(CreateSoftGrnRequest request) {
        List<CreateSoftGrnItemRequest> direct = request.getItems();
        if (direct != null && !direct.isEmpty()) {
            return direct;
        }
        if (request.getReplacementOrderId() == null) {
            return List.of();
        }
        return mapFailLinesFromReplacementOrder(request.getReplacementOrderId());
    }

    private List<? extends BaseSoftGrnItemRequest> resolveUpdateLines(UpdateSoftGrnRequest request) {
        List<? extends BaseSoftGrnItemRequest> direct = request.getItems();
        if (direct != null && !direct.isEmpty()) {
            return direct;
        }
        if (request.getReplacementOrderId() == null) {
            return List.of();
        }
        return mapFailLinesFromReplacementOrder(request.getReplacementOrderId());
    }

    private List<CreateSoftGrnItemRequest> mapFailLinesFromReplacementOrder(UUID replacementOrderId) {
        ReplacementOrder ro =
                replacementOrderRepository
                        .findById(replacementOrderId)
                        .orElseThrow(
                                () ->
                                        new AppException(
                                                ApplicationErrorCode.SOFT_GRN_REPLACEMENT_ORDER_NOT_FOUND,
                                                "Không tìm thấy đơn sản xuất bù"));
        QC qc = ro.getQc();
        if (qc == null || qc.getItems() == null || qc.getItems().isEmpty()) {
            throw new AppException(
                    ApplicationErrorCode.SOFT_GRN_QC_NO_DATA,
                    "Đơn sản xuất bù chưa có dữ liệu QC để map");
        }

        SoftGrn originalSoftGrn = qc.getSoftGrn();
        List<SoftGrnImportLine> originalImportLines = originalSoftGrn != null
                ? softGrnImportLineRepository.findBySoftGrn_IdOrderByIdAsc(originalSoftGrn.getId())
                : List.of();

        UUID fallbackWarehouseId =
                ro.getApplication() != null && ro.getApplication().getWarehouse() != null
                        ? ro.getApplication().getWarehouse().getId()
                        : null;

        List<CreateSoftGrnItemRequest> out = new ArrayList<>();
        for (QCItem qcItem : qc.getItems()) {
            if (qcItem == null) {
                continue;
            }
            JsonNode root = parseQcNote(qcItem.getNote());
            int fail = pickInt(root, "fail", "failedQuantity");
            if (fail <= 0) {
                continue;
            }

            String code = pickText(root, "code");
            String name = qcItem.getItemName() != null ? qcItem.getItemName().trim() : "";
            String sku = pickText(root, "sku", "skuCode");
            String wid = pickText(root, "wid", "warehouseId");
            String iid = pickText(root, "iid", "itemId");

            ItemCategory lineCategory = qcItem.getType() != null
                    ? qcItem.getType()
                    : ItemCategory.MATERIAL;

            UUID warehouseId = CommonUtil.parseUuid(wid);
            if (warehouseId == null) {
                warehouseId = fallbackWarehouseId;
            }
            if (warehouseId == null && !isTestCategory(lineCategory)) {
                throw new AppException(
                        ApplicationErrorCode.SOFT_GRN_WAREHOUSE_NOT_DETERMINED,
                        "Không xác định được kho cho dòng hàng fail từ đơn sản xuất bù");
            }

            double originalUnitPrice = 0.0;
            for (SoftGrnImportLine ol : originalImportLines) {
                boolean match = false;
                if (!iid.isBlank() && ol.getItem() != null && ol.getItem().getId() != null && iid.equalsIgnoreCase(ol.getItem().getId().toString())) {
                    match = true;
                } else if (!sku.isBlank() && sku.equalsIgnoreCase(ol.getSkuCode())) {
                    match = true;
                } else if (!code.isBlank() && code.equalsIgnoreCase(ol.getItemCode())) {
                    match = true;
                }

                if (match) {
                    originalUnitPrice = ol.getUnitPrice() != null ? ol.getUnitPrice() : 0.0;
                    break;
                }
            }

            CreateSoftGrnItemRequest line = new CreateSoftGrnItemRequest();
            line.setCode(!code.isBlank() ? code : name);
            line.setName(!name.isBlank() ? name : (!code.isBlank() ? code : "FAILED_ITEM"));
            line.setSkuCode(!sku.isBlank() ? sku : line.getName());
            line.setImportedQuantity(fail);
            line.setUnitPrice(originalUnitPrice);
            line.setWarehouseId(warehouseId);
            line.setItemCategory(lineCategory);
            line.setFabricCategorySketchId(CommonUtil.parseUuid(pickText(root, "fcs", "fabricCategorySketchId")));
            line.setSketchId(CommonUtil.parseUuid(pickText(root, "sid", "sketchId")));
            out.add(line);
        }

        if (out.isEmpty()) {
            throw new AppException(
                    ApplicationErrorCode.SOFT_GRN_NO_FAIL_LINES,
                    "Đơn sản xuất bù không có dòng fail để nhập kho mềm");
        }
        return out;
    }

    private static JsonNode parseQcNote(String note) {
        if (note == null || note.isBlank()) {
            return QC_NOTE_JSON.createObjectNode();
        }
        String trimmed = note.trim();
        if (!trimmed.startsWith("{")) {
            return QC_NOTE_JSON.createObjectNode();
        }
        try {
            return QC_NOTE_JSON.readTree(trimmed);
        } catch (Exception ex) {
            return QC_NOTE_JSON.createObjectNode();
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

    private static boolean isDuplicateApplicationTitleTypeError(RuntimeException ex) {
        String msg = ex.getMessage();
        return msg != null && msg.contains("Application đã tồn tại với cùng title và type");
    }

    private static String buildReplacementSoftGrnTitle(String baseTitle) {
        return baseTitle + " [RO-" + UUID.randomUUID().toString().substring(0, 8) + "]";
    }

    private void persistImportLines(List<? extends BaseSoftGrnItemRequest> lines, UUID softGrnId) {
        SoftGrn softGrn =
                softGrnRepository
                        .findById(softGrnId)
                        .orElseThrow(
                                () ->
                                        new AppException(
                                                ApplicationErrorCode.SOFT_GRN_NOT_FOUND,
                                                "Không tìm thấy Soft GRN: " + softGrnId));
        for (BaseSoftGrnItemRequest line : lines) {
            boolean testLine = isTestCategory(line.getItemCategory());

            Warehouse warehouse = null;
            if (line.getWarehouseId() != null) {
                warehouse =
                        warehouseRepository
                                .findById(line.getWarehouseId())
                                .orElseThrow(
                                        () ->
                                                new AppException(
                                                        ApplicationErrorCode.SOFT_GRN_WAREHOUSE_NOT_FOUND,
                                                        "Không tìm thấy kho: " + line.getWarehouseId()));
            } else if (!testLine) {
                if (line.getWarehouseId() == null) {
                    throw new AppException(
                            ApplicationErrorCode.SOFT_GRN_WAREHOUSE_NOT_FOUND,
                            "warehouseId bắt buộc với loại hàng không phải TEST");
                }
            }

            Item targetItem = resolveTargetItem(line, softGrnId);

            if (warehouse != null) {
                if (targetItem.getWarehouse() != null
                        && targetItem.getWarehouse().getId() != null
                        && !targetItem.getWarehouse().getId().equals(warehouse.getId())) {
                    throw new AppException(
                            ApplicationErrorCode.SOFT_GRN_ITEM_WRONG_WAREHOUSE,
                            "Item đã gắn với kho khác");
                }
                targetItem.setWarehouse(warehouse);
            } else if (!testLine) {
                throw new AppException(
                        ApplicationErrorCode.SOFT_GRN_WAREHOUSE_NOT_FOUND,
                        "warehouseId bắt buộc với loại hàng không phải TEST");
            }

            if (targetItem.getQuantity() == null) {
                targetItem.setQuantity(0);
            }
            if (targetItem.getReservedQuantity() == null) {
                targetItem.setReservedQuantity(0);
            }
            targetItem.setLastUpdate(LocalDateTime.now());
            targetItem = itemRepository.save(targetItem);

            saveImportLine(softGrn, targetItem, warehouse, line);
        }
    }

    private Item resolveTargetItem(BaseSoftGrnItemRequest line, UUID softGrnId) {
        String normalizedSku = line.getSkuCode() != null ? line.getSkuCode().trim() : "";

        if (line.getItemId() != null) {
            Item selected =
                    itemRepository
                    .findById(line.getItemId())
                    .orElseThrow(
                            () ->
                                    new AppException(
                                            ApplicationErrorCode.SOFT_GRN_ITEM_NOT_FOUND,
                                            "Không tìm thấy item: " + line.getItemId()));
            return resolveCanonicalMergeItem(selected, line);
        }

        if (!normalizedSku.isBlank()) {
            Item bySku = itemRepository.findFirstBySkuCodeIgnoreCase(normalizedSku).orElse(null);
            if (bySku != null) {
                Item candidate = resolveCanonicalMergeItem(bySku, line);
                validateMergeCandidate(candidate, line, "SKU");
                return candidate;
            }
            String baseSku = stripEightHexSuffix(normalizedSku);
            if (!baseSku.equalsIgnoreCase(normalizedSku)) {
                Item byBaseSku = itemRepository.findFirstBySkuCodeIgnoreCase(baseSku).orElse(null);
                if (byBaseSku != null) {
                    Item candidate = resolveCanonicalMergeItem(byBaseSku, line);
                    validateMergeCandidate(candidate, line, "SKU_BASE");
                    return candidate;
                }
            }
        }

        String normalizedCode = line.getCode() != null ? line.getCode().trim() : "";
        if (!normalizedCode.isBlank()) {
            Item byCode = itemRepository.findFirstByItemCodeIgnoreCase(normalizedCode).orElse(null);
            if (byCode != null) {
                Item candidate = resolveCanonicalMergeItem(byCode, line);
                validateMergeCandidate(candidate, line, "ITEM_CODE");
                return candidate;
            }
            String baseCode = stripEightHexSuffix(normalizedCode);
            if (!baseCode.equalsIgnoreCase(normalizedCode)) {
                Item byBaseCode = itemRepository.findFirstByItemCodeIgnoreCase(baseCode).orElse(null);
                if (byBaseCode != null) {
                    Item candidate = resolveCanonicalMergeItem(byBaseCode, line);
                    validateMergeCandidate(candidate, line, "ITEM_CODE_BASE");
                    return candidate;
                }
            }
        }

        // Reservation validation applies only when creating a new item.
        ensureSkuAvailableForFlow(normalizedSku, softGrnId);

        Item item = new Item();
        item.setItemCode(uniqueItemCode(line.getCode().trim()));
        item.setItemName(line.getName().trim());
        item.setSkuCode(normalizedSku);
        item.setItemCategory(line.getItemCategory() != null ? line.getItemCategory() : ItemCategory.MATERIAL);
        item.setItemStatus(ItemStatus.ACTIVE);
        item.setItemDescription(buildImportItemDescription(softGrnId, line));
        item.setWeightedAverage(0.0);
        item.setTotalInboundQty(0);
        item.setTotalInboundValue(0.0);
        return itemRepository.save(item);
    }

    private Item resolveCanonicalMergeItem(Item selected, BaseSoftGrnItemRequest line) {
        if (selected == null || !isSoftGrnDerivedItem(selected)) {
            return selected;
        }
        String lineSku = line.getSkuCode() != null ? line.getSkuCode().trim() : "";
        String lineCode = line.getCode() != null ? line.getCode().trim() : "";
        String selectedSku = selected.getSkuCode() != null ? selected.getSkuCode().trim() : "";
        String selectedCode = selected.getItemCode() != null ? selected.getItemCode().trim() : "";

        Item bySku = findNonSoftGrnItemBySku(stripEightHexSuffix(!lineSku.isBlank() ? lineSku : selectedSku));
        if (bySku != null) {
            return bySku;
        }
        Item byCode = findNonSoftGrnItemByCode(stripEightHexSuffix(!lineCode.isBlank() ? lineCode : selectedCode));
        return byCode != null ? byCode : selected;
    }

    private Item findNonSoftGrnItemBySku(String sku) {
        if (sku == null || sku.isBlank()) {
            return null;
        }
        List<Item> items = itemRepository.findNonSoftGrnBySku(sku, SOFT_GRN_DESC_PREFIX);
        return items.isEmpty() ? null : items.get(0);
    }

    private Item findNonSoftGrnItemByCode(String code) {
        if (code == null || code.isBlank()) {
            return null;
        }
        List<Item> items = itemRepository.findNonSoftGrnByItemCode(code, SOFT_GRN_DESC_PREFIX);
        return items.isEmpty() ? null : items.get(0);
    }

    private static boolean isSoftGrnDerivedItem(Item item) {
        String desc = item.getItemDescription();
        return desc != null && desc.trim().toLowerCase(Locale.ROOT).startsWith("softgrn ");
    }

    private static String stripEightHexSuffix(String value) {
        if (value == null) {
            return "";
        }
        String trimmed = value.trim();
        Matcher matcher = EIGHT_HEX_SUFFIX.matcher(trimmed);
        if (matcher.matches() && matcher.group(1) != null && !matcher.group(1).isBlank()) {
            return matcher.group(1).trim();
        }
        return trimmed;
    }

    private static void validateMergeCandidate(Item existingItem, BaseSoftGrnItemRequest line, String matchedBy) {
        String reqSku = CommonUtil.normalize(line.getSkuCode());
        String reqCode = CommonUtil.normalize(line.getCode());
        String reqName = CommonUtil.normalize(line.getName());

        String exSku = CommonUtil.normalize(existingItem.getSkuCode());
        String exCode = CommonUtil.normalize(existingItem.getItemCode());
        String exName = CommonUtil.normalize(existingItem.getItemName());

        boolean skuConflict = !reqSku.isBlank() && !exSku.isBlank() && !stripEightHexSuffix(reqSku).equals(stripEightHexSuffix(exSku));
        boolean codeConflict = !reqCode.isBlank() && !exCode.isBlank() && !stripEightHexSuffix(reqCode).equals(stripEightHexSuffix(exCode));
        boolean nameConflict = !reqName.isBlank() && !exName.isBlank() && !reqName.equals(exName);
        if (skuConflict) {
            throw new AppException(
                    ApplicationErrorCode.SOFT_GRN_ITEM_SKU_CONFLICT,
                    "SKU không khớp item hiện có (match by " + matchedBy + "). Vui lòng kiểm tra lại SKU.");
        }
        if (codeConflict) {
            throw new AppException(
                    ApplicationErrorCode.SOFT_GRN_ITEM_CODE_CONFLICT,
                    "Mã hàng không khớp item hiện có (match by " + matchedBy + "). Vui lòng kiểm tra lại mã hàng.");
        }
        if (nameConflict) {
            throw new AppException(
                    ApplicationErrorCode.SOFT_GRN_ITEM_NAME_CONFLICT,
                    "Tên hàng không khớp item hiện có (match by " + matchedBy + "). Vui lòng kiểm tra lại tên hàng.");
        }
    }

    private void saveImportLine(
            SoftGrn softGrn, Item item, Warehouse warehouse, BaseSoftGrnItemRequest line) {
        SoftGrnImportLine importLine = new SoftGrnImportLine();
        importLine.setSoftGrn(softGrn);
        importLine.setItem(item);
        importLine.setWarehouse(warehouse);
        importLine.setImportedQuantity(line.getImportedQuantity() != null ? line.getImportedQuantity() : 0);
        importLine.setUnitPrice(line.getUnitPrice() != null ? line.getUnitPrice() : 0.0);
        importLine.setItemCode(item.getItemCode());
        importLine.setItemName(item.getItemName());
        importLine.setSkuCode(item.getSkuCode());
        importLine.setItemCategory(
                line.getItemCategory() != null
                        ? line.getItemCategory().name()
                        : (item.getItemCategory() != null ? item.getItemCategory().name() : null));
        importLine.setFabricCategorySketchId(
                line.getFabricCategorySketchId() != null
                        ? line.getFabricCategorySketchId().toString()
                        : null);
        importLine.setSketchId(line.getSketchId() != null ? line.getSketchId().toString() : null);
        softGrnImportLineRepository.save(importLine);
    }

    public static void applyInboundWeightedAverage(Item item, Integer importedQty, Double unitPrice) {
        int inQty = importedQty != null ? importedQty : 0;
        double inPrice = unitPrice != null ? unitPrice : 0.0;
        if (inQty <= 0 || inPrice < 0) {
            return;
        }
        int oldQty = item.getTotalInboundQty() != null ? item.getTotalInboundQty() : 0;
        double oldValue = item.getTotalInboundValue() != null ? item.getTotalInboundValue() : 0.0;

        int newQty = oldQty + inQty;
        double newValue = oldValue + (inQty * inPrice);
        double newWeightedAverage = newQty > 0 ? (newValue / newQty) : 0.0;

        item.setTotalInboundQty(newQty);
        item.setTotalInboundValue(newValue);
        item.setWeightedAverage(newWeightedAverage);
    }

    private String uniqueItemCode(String base) {
        String code = base;
        int guard = 0;
        while (itemRepository.existsByItemCode(code) && guard < 50) {
            code = base + "-" + UUID.randomUUID().toString().substring(0, 8);
            guard++;
        }
        if (itemRepository.existsByItemCode(code)) {
            throw new AppException(
                    ApplicationErrorCode.SOFT_GRN_ITEM_CODE_UNIQUE_FAILED, "Không tạo được mã hàng (item code) duy nhất");
        }
        return code;
    }

    private static boolean isTestCategory(ItemCategory cat) {
        return cat == ItemCategory.TEST_MATERIAL || cat == ItemCategory.TEST_PRODUCT;
    }

    private static boolean isTestCategory(String rawCategory) {
        if (rawCategory == null || rawCategory.isBlank()) {
            return false;
        }
        try {
            return isTestCategory(ItemCategory.valueOf(rawCategory.trim().toUpperCase(Locale.ROOT)));
        } catch (IllegalArgumentException ex) {
            return false;
        }
    }

    private static String buildImportItemDescription(UUID softGrnId, BaseSoftGrnItemRequest line) {
        StringBuilder sb = new StringBuilder();
        sb.append(SOFT_GRN_DESC_PREFIX).append(softGrnId);
        if (line.getFabricCategorySketchId() != null) {
            sb.append(" | fcs=").append(line.getFabricCategorySketchId());
        }
        if (line.getSketchId() != null) {
            sb.append(" | sid=").append(line.getSketchId());
        }
        return sb.toString();
    }
}
