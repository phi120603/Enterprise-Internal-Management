package org.be.manager.application.service.impl.qc;

import lombok.RequiredArgsConstructor;
import org.be.manager.application.dto.request.application.ApplicationRequest;
import org.be.manager.application.dto.request.qc.CreateQcRequest;
import org.be.manager.application.dto.request.qc.QcLineRequest;
import org.be.manager.application.dto.request.qc.UpdateQcRequest;
import org.be.manager.application.dto.response.qc.QcDetailDto;
import org.be.manager.application.dto.response.qc.QcSummaryDto;
import org.be.manager.application.dto.response.qc.QcTableDto;
import org.be.manager.application.mapper.QcMapper;
import org.be.manager.application.repository.QCRepository;
import org.be.manager.application.repository.SoftGrnRepository;
import org.be.manager.application.service.interfaces.application.IApplicationDomainService;
import org.be.manager.application.service.interfaces.qc.IQcApplicationApiDomainService;
import org.be.manager.application.service.interfaces.softgrn.ISoftGrnDomainService;
import org.be.manager.entity.*;
import org.be.manager.entity.Record;
import org.be.manager.enums.*;
import org.be.manager.application.repository.SoftGrnImportLineRepository;
import org.be.manager.inventory.repository.ItemRepository;
import org.be.manager.inventory.repository.MaterialSubcontractorSourceRepository;
import org.be.manager.inventory.repository.SampleItemRepository;
import org.be.manager.inventory.repository.WarehouseRepository;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.util.CommonUtil;
import org.be.manager.application.exception.ApplicationErrorCode;
import org.be.manager.exception.AppException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class QcApplicationDomainService implements IQcApplicationApiDomainService {

    private final QCRepository qcRepository;
    private final SoftGrnRepository softGrnRepository;
    private final IApplicationDomainService applicationService;
    private final org.be.manager.application.repository.ApplicationRepository applicationRepository;
    private final WarehouseRepository warehouseRepository;
    private final ISoftGrnDomainService softGrnDomainService;
    private final QcMapper qcMapper;
    private final ItemRepository itemRepository;
    private final SampleItemRepository sampleItemRepository;
    private final SoftGrnImportLineRepository softGrnImportLineRepository;
    private final MaterialSubcontractorSourceRepository materialSubcontractorSourceRepository;

    @Override
    @Transactional
    public CreateUpdateResponse update(UUID id, UpdateQcRequest request) {
        checkUpdate(id);

        QC qc = qcRepository.findById(id)
                .orElseThrow(() -> new AppException(ApplicationErrorCode.QC_NOT_FOUND, "Không tìm thấy QC"));

        Application app = qc.getApplication();
        if (app == null) {
            throw new AppException(ApplicationErrorCode.QC_NO_APPLICATION, "QC không gắn Application");
        }

        // 1. Update Application Title
        app.setTitle(request.getTitle().trim());
        applicationRepository.save(app);

        // 2. Replace old lines in DB, then repopulate
        if (qc.getItems() == null) {
            qc.setItems(new ArrayList<>());
        } else {
            qc.getItems().clear();
        }
        qc.setQcName(request.getTitle().trim());
        qc.setType(inferQcType(request.getItems()));
        qc.setResult(computeResult(request.getItems()));

        for (QcLineRequest line : request.getItems()) {
            ItemCategory itemType = parseItemCategory(line.getItemCategory());
            if (!isTestCategory(itemType)) {
                warehouseRepository.findById(line.getWarehouseId())
                        .orElseThrow(() -> new AppException(ApplicationErrorCode.QC_WAREHOUSE_NOT_FOUND, "Không tìm thấy kho: " + line.getWarehouseId()));
            }

            QCItem qi = new QCItem();
            qi.setQc(qc);
            qi.setItemName(line.getName() != null ? line.getName().trim() : "");
            qi.setNote(encodeNote(line));
            qi.setIsPassed(line.getFailedQuantity() != null && line.getFailedQuantity() == 0);
            qi.setType(parseItemCategory(line.getItemCategory()));
            qc.getItems().add(qi);
        }

        qcRepository.save(qc);

        // 3. Resubmit
        applicationService.resubmitApplication(app.getId());

        return new CreateUpdateResponse(id);
    }

    @Transactional(readOnly = true)
        public List<QcTableDto> list(
            String titleFilter,
            Integer page,
            Integer pageSize,
            String sortField,
            String sortDirection) {

        List<QC> all = qcRepository.findAll();
        List<QcTableDto> rows =
                all.stream()
                        .filter(
                                qc ->
                                        qc.getApplication() != null
                                                && qc.getApplication().getApplicationType()
                                                        == ApplicationType.QC)
                        .map(qcMapper::toListRow)
                        .collect(Collectors.toList());

        if (titleFilter != null && !titleFilter.isBlank()) {
            String q = titleFilter.trim().toLowerCase(Locale.ROOT);
            rows =
                    rows.stream()
                            .filter(
                                    r ->
                                            r.getTitle() != null
                                                    && r.getTitle().toLowerCase(Locale.ROOT).contains(q))
                            .collect(Collectors.toList());
        }

        return qcMapper.applySortAndPagination(rows, sortField, sortDirection, page, pageSize);
    }

    @Transactional(readOnly = true)
        public QcDetailDto getDetail(UUID qcId) {
        QC qc = qcRepository.findById(qcId)
                .orElseThrow(() -> new AppException(ApplicationErrorCode.QC_NOT_FOUND, "Không tìm thấy QC"));
        return qcMapper.toDetailResponse(qc);
    }

    @Transactional(readOnly = true)
        public QcDetailDto viewDetailQcByApplicationId(UUID applicationId) {
        QC qc = qcRepository.findByApplicationId(applicationId)
                .orElseThrow(() -> new AppException(ApplicationErrorCode.QC_NOT_FOUND, "Không tìm thấy QC"));
        return qcMapper.toDetailResponse(qc);
    }

    @Override
    @Transactional(readOnly = true)
    public void checkUpdate(UUID id) {
        QC qc = qcRepository.findById(id)
                .orElseThrow(() -> new AppException(ApplicationErrorCode.QC_NOT_FOUND, "Không tìm thấy QC"));
        Application app = qc.getApplication();
        if (app == null) {
            throw new AppException(ApplicationErrorCode.QC_NO_APPLICATION, "QC không gắn Application");
        }
        if (app.getApplicationStatus() != ApplicationStatus.REJECTED) {
            throw new AppException(ApplicationErrorCode.QC_UPDATE_NOT_REJECTED, "Chỉ có thể cập nhật QC khi trạng thái là REJECTED");
        }
    }

    @Transactional
    public CreateUpdateResponse createFromSoftGrn(CreateQcRequest request) {
        SoftGrn softGrn = softGrnRepository.findById(request.getSoftGrnId())
                .orElseThrow(() -> new AppException(ApplicationErrorCode.SOFT_GRN_NOT_FOUND, "Không tìm thấy Soft GRN"));

        softGrnDomainService.requireSoftGrnApproved(softGrn);

        if (qcRepository.existsBySoftGrn_Id(softGrn.getId())) {
            throw new AppException(ApplicationErrorCode.QC_ALREADY_EXISTS, "Đã tồn tại QC cho Soft GRN này");
        }

        Application application = applicationService.createApplication(
                new ApplicationRequest(request.getTitle().trim(), ApplicationType.QC));

        QC qc = new QC();
        qc.setApplication(application);
        qc.setSoftGrn(softGrn);
        qc.setQcName(request.getTitle().trim());
        qc.setType(inferQcType(request.getItems()));
        qc.setResult(computeResult(request.getItems()));

        List<QCItem> qcItems = new ArrayList<>();
        for (QcLineRequest line : request.getItems()) {
            ItemCategory itemType = parseItemCategory(line.getItemCategory());
            if (!isTestCategory(itemType)) {
                warehouseRepository.findById(line.getWarehouseId())
                        .orElseThrow(() -> new AppException(ApplicationErrorCode.QC_WAREHOUSE_NOT_FOUND, "Không tìm thấy kho: " + line.getWarehouseId()));
            }

            QCItem qi = new QCItem();
            qi.setQc(qc);
            qi.setItemName(line.getName() != null ? line.getName().trim() : "");
            qi.setNote(encodeNote(line));
            qi.setIsPassed(line.getFailedQuantity() != null && line.getFailedQuantity() == 0);
            qi.setType(parseItemCategory(line.getItemCategory()));
            qcItems.add(qi);
        }
        qc.setItems(qcItems);

        QC saved = qcRepository.save(qc);

        applicationService.createLog(
                application,
                "CREATE_QC",
                null,
                application.getApplicationStatus() != null ? application.getApplicationStatus().name() : null,
                "Tạo QC thành công",
                1,
                true,
                false
        );

        return new CreateUpdateResponse(saved.getId());
    }

    @Override
    @Transactional
    public CreateUpdateResponse approve(UUID qcId, String comment) {
        QC qc = qcRepository.findById(qcId)
                .orElseThrow(() -> new AppException(ApplicationErrorCode.QC_NOT_FOUND, "Không tìm thấy QC"));
        Application app = qc.getApplication();
        if (app == null) {
            throw new AppException(ApplicationErrorCode.QC_NO_APPLICATION, "QC không gắn Application");
        }
        applicationService.approveApplication(app.getId(), comment);
        syncSampleItemsOnQcApproval(qc);
        return new CreateUpdateResponse(qcId);
    }

    @Override
    @Transactional
    public CreateUpdateResponse reject(UUID qcId, String comment) {
        QC qc = qcRepository.findById(qcId)
                .orElseThrow(() -> new AppException(ApplicationErrorCode.QC_NOT_FOUND, "Không tìm thấy QC"));
        Application app = qc.getApplication();
        if (app == null) {
            throw new AppException(ApplicationErrorCode.QC_NO_APPLICATION, "QC không gắn Application");
        }
        applicationService.rejectApplication(app.getId(), comment);
        return new CreateUpdateResponse(qcId);
    }

    private static QCType inferQcType(List<QcLineRequest> lines) {
        boolean anyProduct = false;
        boolean anyMaterial = false;
        for (QcLineRequest line : lines) {
            ItemCategory t = parseItemCategory(line.getItemCategory());
            if (isProductCategory(t)) {
                anyProduct = true;
            } else {
                anyMaterial = true;
            }
        }
        if (anyProduct && !anyMaterial) {
            return QCType.PRODUCT;
        }
        return QCType.MATERIAL;
    }

    private static QCResult computeResult(List<QcLineRequest> lines) {
        for (QcLineRequest line : lines) {
            int f = line.getFailedQuantity() != null ? line.getFailedQuantity() : 0;
            if (f > 0) {
                return QCResult.FAIL;
            }
        }
        return QCResult.PASS;
    }

    private static ItemCategory parseItemCategory(String raw) {
        if (raw == null || raw.isBlank()) {
            return ItemCategory.MATERIAL;
        }
        try {
            return ItemCategory.valueOf(raw.trim().toUpperCase(Locale.ROOT));
        } catch (IllegalArgumentException ex) {
            return ItemCategory.MATERIAL;
        }
    }

    private void syncSampleItemsOnQcApproval(QC qc) {
        SoftGrn sg = qc.getSoftGrn();
        if (sg == null) return;
        Record record = sg.getRecord();
        if (record == null) return;
        ItemCategory cat = record.getRecordItemCategory();
        if (cat != ItemCategory.TEST_MATERIAL && cat != ItemCategory.TEST_PRODUCT) return;
        if (qc.getItems() == null) return;

        List<SoftGrnImportLine> importLines =
                softGrnImportLineRepository.findBySoftGrn_IdOrderByIdAsc(sg.getId());

        for (QCItem qi : qc.getItems()) {
            if (qi == null) continue;
            if (!isTestCategory(qi.getType())) continue;

            tools.jackson.databind.JsonNode root = CommonUtil.parseQcNote(qi.getNote());
            int pass = CommonUtil.pickInt(root, "pass", "passedQuantity");
            if (pass <= 0) continue;

            String iid = CommonUtil.pickText(root, "iid", "itemId");
            String sku = CommonUtil.pickText(root, "sku", "skuCode");
            String code = CommonUtil.pickText(root, "code");
            String wid = CommonUtil.pickText(root, "wid", "warehouseId");
            UUID warehouseId = CommonUtil.parseUuid(wid);
            if (warehouseId == null) {
                for (SoftGrnImportLine sil : importLines) {
                    if (sil.getItem() != null && sil.getItem().getId().equals(CommonUtil.parseUuid(iid))) {
                        if (sil.getWarehouse() != null) {
                            warehouseId = sil.getWarehouse().getId();
                        }
                        break;
                    }
                }
            }
            Warehouse warehouse = null;
            if (warehouseId != null) {
                warehouse = warehouseRepository.findById(warehouseId).orElse(null);
            }

            ItemCategory itemCat = qi.getType();
            if (itemCat == ItemCategory.TEST_PRODUCT) {
                itemCat = ItemCategory.PRODUCT;
            } else if (itemCat == ItemCategory.TEST_MATERIAL) {
                itemCat = ItemCategory.MATERIAL;
            }

            // 1. Try by id
            Item item = null;
            UUID itemId = CommonUtil.parseUuid(iid);
            if (itemId != null) {
                item = itemRepository.findById(itemId).orElse(null);
            }
            // 2. Try by SKU
            if (item == null && !sku.isBlank()) {
                item = itemRepository.findFirstBySkuCodeIgnoreCase(sku).orElse(null);
            }
            // 3. Create new Item
            if (item == null) {
                softGrnDomainService.ensureSkuAvailableForFlow(sku, sg.getId());
                item = Item.builder()
                        .itemCode(code.isBlank() ? null : code)
                        .itemName(qi.getItemName() != null ? qi.getItemName() : "")
                        .skuCode(sku.isBlank() ? null : sku)
                        .itemCategory(itemCat)
                        .quantity(0)
                        .reservedQuantity(0)
                        .lastUpdate(LocalDateTime.now())
                        .build();
            }

            if (warehouse != null) {
                if (item.getWarehouse() != null
                        && item.getWarehouse().getId() != null
                        && !item.getWarehouse().getId().equals(warehouse.getId())) {
                    throw new AppException(
                            ApplicationErrorCode.QC_ITEM_WRONG_WAREHOUSE,
                            "Item đã gắn với kho khác trong mô hình QC");
                }
                item.setWarehouse(warehouse);
            }

            // Keep Item on real inventory categories; test semantics belong to SampleItem/QC only.
            if (item.getItemCategory() == null || isTestCategory(item.getItemCategory())) {
                item.setItemCategory(itemCat);
            }

            // Item promoted by QC should be visible in inventory list, not hidden as pending SoftGRN row.
            if (item.getItemDescription() != null
                    && item.getItemDescription().trim().toLowerCase(Locale.ROOT).startsWith("softgrn ")) {
                item.setItemDescription(null);
            }

            item = itemRepository.save(item);

            final UUID resolvedId = item.getId();
            SampleItem sampleItem = sampleItemRepository.findByItem_Id(resolvedId).orElse(null);
            if (sampleItem != null) {
                sampleItem.setQuantity((sampleItem.getQuantity() != null ? sampleItem.getQuantity() : 0) + pass);
            } else {
                sampleItem = SampleItem.builder()
                        .quantity(pass)
                        .item(item)
                        .build();
            }
            sampleItemRepository.save(sampleItem);

            double price = 0.0;
            final UUID resolvedItemId = item.getId();
            for (SoftGrnImportLine sil : importLines) {
                if (sil.getItem() != null && sil.getItem().getId().equals(resolvedItemId)) {
                    price = sil.getUnitPrice() != null ? sil.getUnitPrice() : 0.0;
                    break;
                }
            }
            MaterialSubcontractorSource msc = new MaterialSubcontractorSource();
            msc.setItem(item);
            msc.setPrice(price);
            msc.setImportedQuantity(pass);
            msc.setDeliveryDate(new java.util.Date());
            msc.setSampleItem(sampleItem);
            if (record.getSupplier() != null) {
                msc.setSupplier(record.getSupplier());
                msc.setParty(record.getSupplier().getParty());
            } else if (record.getSubcontractor() != null) {
                msc.setSubcontractor(record.getSubcontractor());
                msc.setParty(record.getSubcontractor().getParty());
            }
            materialSubcontractorSourceRepository.save(msc);
        }
    }

    @Override
    @Transactional(readOnly = true)
    public List<QcSummaryDto> getMaterialTestQcSummaries() {
        return qcRepository.findAll().stream()
                .filter(qc -> {
                    Application app = qc.getApplication();
                    if (app == null || app.getApplicationStatus() != ApplicationStatus.APPROVED) return false;
                    try {
                        org.be.manager.entity.SoftGrn sg = qc.getSoftGrn();
                        if (sg == null) return false;
                        org.be.manager.entity.Record rec = sg.getRecord();
                        if (rec == null) return false;
                        return rec.getRecordItemCategory() == ItemCategory.TEST_MATERIAL;
                    } catch (Exception e) {
                        return false;
                    }
                })
                .map(qc -> new QcSummaryDto(qc.getId(), qc.getQcName(), qc.getApplication().getApplicationStatus()))
                .collect(Collectors.toList());
    }

    private static boolean isTestCategory(ItemCategory category) {
        return category == ItemCategory.TEST_MATERIAL || category == ItemCategory.TEST_PRODUCT;
    }

    private static boolean isProductCategory(ItemCategory category) {
        return category == ItemCategory.PRODUCT || category == ItemCategory.TEST_PRODUCT;
    }

    private String encodeNote(QcLineRequest line) {
        StringBuilder sb = new StringBuilder();
        sb.append("{\"v\":1");
        sb.append(",\"imp\":").append(line.getImportedQuantity() != null ? line.getImportedQuantity() : 0);
        sb.append(",\"pass\":").append(line.getPassedQuantity() != null ? line.getPassedQuantity() : 0);
        sb.append(",\"fail\":").append(line.getFailedQuantity() != null ? line.getFailedQuantity() : 0);
        sb.append(",\"code\":\"").append(CommonUtil.jsonEsc(line.getCode())).append("\"");
        sb.append(",\"sku\":\"").append(CommonUtil.jsonEsc(line.getSkuCode())).append("\"");
        sb.append(",\"wid\":\"").append(CommonUtil.jsonEsc(line.getWarehouseId() != null ? line.getWarehouseId().toString() : "")).append("\"");
        if (line.getItemId() != null) {
            sb.append(",\"iid\":\"").append(CommonUtil.jsonEsc(line.getItemId().toString())).append("\"");
        }
        if (line.getFabricCategorySketchId() != null) {
            sb.append(",\"fcs\":\"").append(CommonUtil.jsonEsc(line.getFabricCategorySketchId().toString())).append("\"");
        }
        if (line.getSketchId() != null) {
            sb.append(",\"sid\":\"").append(CommonUtil.jsonEsc(line.getSketchId().toString())).append("\"");
        }
        sb.append(",\"unote\":\"").append(CommonUtil.jsonEsc(line.getNote())).append("\"}");
        return sb.toString();
    }
}
