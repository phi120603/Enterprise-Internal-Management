package org.be.manager.application.service.impl.hardgrn;

import lombok.RequiredArgsConstructor;
import org.be.manager.application.dto.request.application.ApplicationRequest;
import org.be.manager.application.dto.request.hardgrn.CreateHardGrnRequest;
import org.be.manager.application.dto.request.hardgrn.UpdateHardGrnRequest;
import org.be.manager.application.dto.response.hardgrn.HardGrnDetailDto;
import org.be.manager.application.dto.response.hardgrn.HardGrnSummaryDto;
import org.be.manager.application.dto.response.hardgrn.HardGrnTableDto;
import org.be.manager.application.mapper.HardGrnMapper;
import org.be.manager.application.repository.HardGrnRepository;
import org.be.manager.application.repository.QCRepository;
import org.be.manager.application.repository.SoftGrnRepository;
import org.be.manager.application.service.interfaces.application.IApplicationDomainService;
import org.be.manager.application.service.impl.softgrn.SoftGrnDomainService;
import org.be.manager.application.service.interfaces.hardgrn.IHardGrnDomainService;
import org.be.manager.application.exception.ApplicationErrorCode;
import org.be.manager.exception.AppException;
import org.be.manager.application.service.interfaces.softgrn.ISoftGrnDomainService;
import org.be.manager.entity.*;
import org.be.manager.entity.Record;
import org.be.manager.enums.ApplicationStatus;
import org.be.manager.enums.ApplicationType;
import org.be.manager.enums.ItemCategory;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.inventory.repository.ItemRepository;
import org.be.manager.application.repository.SoftGrnImportLineRepository;
import org.be.manager.inventory.repository.MaterialSubcontractorSourceRepository;
import org.be.manager.util.CommonUtil;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import tools.jackson.databind.JsonNode;

import java.time.LocalDateTime;
import java.util.Comparator;
import java.util.Date;
import java.util.List;
import java.util.Locale;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class HardGrnDomainService implements IHardGrnDomainService {

    private final HardGrnRepository hardGrnRepository;
    private final SoftGrnRepository softGrnRepository;
    private final QCRepository qcRepository;
    private final IApplicationDomainService applicationService;
    private final ISoftGrnDomainService softGrnDomainService;
    private final ItemRepository itemRepository;
    private final SoftGrnImportLineRepository softGrnImportLineRepository;
    private final org.be.manager.inventory.repository.WarehouseRepository warehouseRepository;
    private final org.be.manager.application.repository.ApplicationRepository applicationRepository;
    private final HardGrnMapper hardGrnMapper;
    private final MaterialSubcontractorSourceRepository materialSubcontractorSourceRepository;

    @Override
    @Transactional(readOnly = true)
    public void checkUpdate(UUID id) {
        HardGrn hg = hardGrnRepository.findById(id)
                .orElseThrow(() -> new AppException(ApplicationErrorCode.HARD_GRN_NOT_FOUND, "Không tìm thấy đơn nhập kho cứng"));

        Application app = hg.getApplication();
        if (app == null) {
            throw new AppException(ApplicationErrorCode.HARD_GRN_NO_APPLICATION, "Hard GRN không gắn Application");
        }
        if (app.getApplicationStatus() != ApplicationStatus.REJECTED) {
            throw new AppException(ApplicationErrorCode.HARD_GRN_UPDATE_NOT_REJECTED, "Chỉ có thể cập nhật Hard GRN khi trạng thái là REJECTED");
        }
    }

    @Override
    @Transactional
    public CreateUpdateResponse update(UUID id, UpdateHardGrnRequest request) {
        checkUpdate(id);

        HardGrn hg = hardGrnRepository.findById(id)
                .orElseThrow(() -> new AppException(ApplicationErrorCode.HARD_GRN_NOT_FOUND, "Không tìm thấy đơn nhập kho cứng"));

        Application app = hg.getApplication();
        if (app == null) {
            throw new AppException(ApplicationErrorCode.HARD_GRN_NO_APPLICATION, "Hard GRN không gắn Application");
        }

        app.setTitle(request.getTitle().trim());
        applicationRepository.save(app);

        applicationService.resubmitApplication(app.getId());

        return new CreateUpdateResponse(id);
    }

    @Transactional(readOnly = true)
    public List<HardGrnTableDto> listAll(String titleFilter) {
        List<HardGrn> rows = hardGrnRepository.findAll();
        List<HardGrnTableDto> mapped =
            rows.stream()
                .map(hardGrnMapper::toTableResponse)
                .collect(Collectors.toList());
        if (titleFilter != null && !titleFilter.isBlank()) {
            String q = titleFilter.trim().toLowerCase(Locale.ROOT);
            mapped =
                    mapped.stream()
                            .filter(
                                    r ->
                            r != null
                                && r.getTitle() != null
                                && r.getTitle()
                                                            .toLowerCase(Locale.ROOT)
                                                            .contains(q))
                            .collect(Collectors.toList());
        }
        mapped.sort(
                Comparator.comparing(
                HardGrnTableDto::getCreatedAt,
                        Comparator.nullsLast(Comparator.reverseOrder())));
        return mapped;
    }

            @Override
            @Transactional(readOnly = true)
            public List<HardGrnSummaryDto> getApprovedOutboundNoteCandidates() {
                return hardGrnRepository.findAll().stream()
                        .filter(hg -> {
                            Application app = hg.getApplication();
                            if (app == null || app.getApplicationStatus() != ApplicationStatus.APPROVED) return false;
                            try {
                                QC qc = hg.getQc();
                                if (qc == null) return false;
                                org.be.manager.entity.SoftGrn sg = qc.getSoftGrn();
                                if (sg == null) return false;
                                org.be.manager.entity.Record rec = sg.getRecord();
                                if (rec == null) return false;
                                return rec.getRecordItemCategory() == ItemCategory.MATERIAL;
                            } catch (Exception e) {
                                return false;
                            }
                        })
                        .map(hg -> new HardGrnSummaryDto(
                                hg.getId(),
                                hg.getApplication().getTitle(),
                            hg.getApplication().getApplicationStatus()))
                        .toList();
            }

    @Transactional(readOnly = true)
    public HardGrnDetailDto getById(UUID id) {
        HardGrn hg = hardGrnRepository.findById(id).orElseThrow(() -> new AppException(ApplicationErrorCode.HARD_GRN_NOT_FOUND, "Không tìm thấy đơn nhập kho cứng"));
        return hardGrnMapper.mapToDetailResponse(hg, hardGrnMapper.toTableResponse(hg));
    }

    @Transactional(readOnly = true)
    public HardGrnDetailDto viewDetailHardGrnByApplicationId(UUID id) {
        HardGrn hg = hardGrnRepository.findByApplicationId(id)
                .orElseThrow(() -> new AppException(ApplicationErrorCode.HARD_GRN_NOT_FOUND, "Không tìm thấy đơn nhập kho cứng"));
        return hardGrnMapper.mapToDetailResponse(hg, hardGrnMapper.toTableResponse(hg));
    }

    @Transactional
    public CreateUpdateResponse create(CreateHardGrnRequest request) {
        SoftGrn softGrn = softGrnRepository.findById(request.getSoftGrnId())
                .orElseThrow(() -> new AppException(ApplicationErrorCode.SOFT_GRN_NOT_FOUND, "Không tìm thấy Soft GRN"));

        if (softGrn.getRecord() != null) {
            ItemCategory cat = softGrn.getRecord().getRecordItemCategory();
            if (cat == ItemCategory.TEST_MATERIAL || cat == ItemCategory.TEST_PRODUCT) {
                throw new AppException(ApplicationErrorCode.HARD_GRN_NOT_FOR_TEST,
                        "Đơn nhập kho cứng không áp dụng cho hàng kiểm tra (TEST)");
            }
        }

        softGrnDomainService.requireSoftGrnApproved(softGrn);

        QC qc = pickLatestQc(request.getSoftGrnId());
        if (qc == null) {
            throw new AppException(ApplicationErrorCode.HARD_GRN_NO_QC, "Chưa có QC cho Soft GRN này — không thể tạo đơn nhập kho cứng");
        }

        if (hardGrnRepository.existsByQc_Id(qc.getId())) {
            throw new AppException(ApplicationErrorCode.HARD_GRN_ALREADY_EXISTS, "Đã tồn tại đơn nhập kho cứng cho QC của Soft GRN này");
        }

        Application application = applicationService.createApplication(
                new ApplicationRequest(request.getTitle().trim(), ApplicationType.HARD_GRN));

        HardGrn hg = new HardGrn();
        hg.setApplication(application);
        hg.setQc(qc);
        HardGrn saved = hardGrnRepository.save(hg);

        applicationService.createLog(
                application,
                "CREATE_HARD_GRN",
                null,
                application.getApplicationStatus() != null ? application.getApplicationStatus().name() : null,
                "Tạo đơn nhập kho cứng thành công",
                1,
                true,
                false
        );

        return new CreateUpdateResponse(saved.getId());
    }

    @Transactional
    public void syncInventoryOnApproval(Application application) {
        HardGrn hg = hardGrnRepository.findByApplicationId(application.getId())
                .orElseThrow(() -> new AppException(ApplicationErrorCode.HARD_GRN_NOT_FOUND, "Không tìm thấy Hard GRN"));

        QC qc = hg.getQc();
        if (qc == null || qc.getItems() == null) return;

        SoftGrn sg = qc.getSoftGrn();
        if (sg == null) return;

        if (sg.getRecord() != null) {
            ItemCategory cat = sg.getRecord().getRecordItemCategory();
            if (cat == ItemCategory.TEST_MATERIAL || cat == ItemCategory.TEST_PRODUCT) {
                return;
            }
        }

        List<SoftGrnImportLine> importLines = softGrnImportLineRepository.findBySoftGrn_IdOrderByIdAsc(sg.getId());

        for (QCItem qi : qc.getItems()) {
            JsonNode root = CommonUtil.parseQcNote(qi.getNote());
            int pass = CommonUtil.pickInt(root, "pass", "passedQuantity");
            if (pass <= 0) continue;

            String itemIdStr = CommonUtil.pickText(root, "iid", "itemId");
            UUID itemId = CommonUtil.parseUuid(itemIdStr);
            if (itemId == null) continue;

            Item item = itemRepository.findById(itemId).orElse(null);
            if (item == null) continue;

            double price = 0.0;
            for (SoftGrnImportLine sil : importLines) {
                if (sil.getItem() != null && sil.getItem().getId().equals(itemId)) {
                    price = sil.getUnitPrice() != null ? sil.getUnitPrice() : 0.0;
                    break;
                }
            }

            SoftGrnDomainService.applyInboundWeightedAverage(item, pass, price);

            String wid = CommonUtil.pickText(root, "wid", "warehouseId");
            UUID warehouseId = CommonUtil.parseUuid(wid);
            if (warehouseId == null) {
                for (SoftGrnImportLine sil : importLines) {
                    if (sil.getItem() != null && sil.getItem().getId().equals(itemId)) {
                        if (sil.getWarehouse() != null) {
                            warehouseId = sil.getWarehouse().getId();
                        }
                        break;
                    }
                }
            }

            if (warehouseId != null) {
                Warehouse warehouse = warehouseRepository.findById(warehouseId).orElse(null);
                if (warehouse != null) {
                    if (item.getWarehouse() != null
                            && item.getWarehouse().getId() != null
                            && !item.getWarehouse().getId().equals(warehouse.getId())) {
                        throw new AppException(
                                ApplicationErrorCode.HARD_GRN_ITEM_WRONG_WAREHOUSE,
                                "Item đã gắn với kho khác trong mô hình 1-n");
                    }
                    item.setWarehouse(warehouse);
                }
            }

            int oldQty = item.getQuantity() != null ? item.getQuantity() : 0;
            item.setQuantity(oldQty + pass);
            if (item.getReservedQuantity() == null) {
                item.setReservedQuantity(0);
            }
            item.setLastUpdate(LocalDateTime.now());
            itemRepository.save(item);
            recordMaterialSubcontractorSource(item, price, pass, sg, null);
        }
    }

    private void recordMaterialSubcontractorSource(
            Item item, double price, int importedQty, SoftGrn sg, SampleItem sampleItem) {
        MaterialSubcontractorSource msc = new MaterialSubcontractorSource();
        msc.setItem(item);
        msc.setPrice(price);
        msc.setImportedQuantity(importedQty);
        msc.setDeliveryDate(new Date());
        msc.setSampleItem(sampleItem);

        Record record = sg.getRecord();
        if (record != null) {
            msc.setSupplier(record.getSupplier());
            msc.setSubcontractor(record.getSubcontractor());
            if (record.getSupplier() != null) {
                msc.setParty(record.getSupplier().getParty());
            } else if (record.getSubcontractor() != null) {
                msc.setParty(record.getSubcontractor().getParty());
            }
        }

        materialSubcontractorSourceRepository.save(msc);
    }

    private QC pickLatestQc(UUID softGrnId) {
        return qcRepository.findBySoftGrn_Id(softGrnId).stream()
                .filter(q -> q.getApplication() != null && q.getApplication().getCreateAt() != null)
                .max(Comparator.comparing(q -> q.getApplication().getCreateAt()))
                .orElse(null);
    }

    @Override
    public void requireHardGrnApproved(HardGrn hardGrn) {
        if (hardGrn == null) {
            throw new AppException(ApplicationErrorCode.HARD_GRN_NOT_FOUND, "Không tìm thấy Hard GRN");
        }
        Application app = hardGrn.getApplication();
        if (app == null) {
            throw new AppException(ApplicationErrorCode.HARD_GRN_NO_APPLICATION, "HardGrn không gắn Application");
        }
        if (app.getApplicationStatus() != ApplicationStatus.APPROVED) {
            throw new AppException(ApplicationErrorCode.HARD_GRN_NOT_APPROVED,
                    "Đơn nhập kho cứng (HardGrn) phải được duyệt (APPROVED) trước khi thực hiện thao tác này");
        }
    }

    @Override
    @jakarta.transaction.Transactional
    public CreateUpdateResponse approve(java.util.UUID id, String comment) {
        HardGrn hardGrn = hardGrnRepository.findById(id)
                .orElseThrow(() -> new AppException(ApplicationErrorCode.HARD_GRN_NOT_FOUND, "HardGrn không tồn tại"));
        Application app = getApplicationOrThrow(hardGrn);

        applicationService.approveApplication(app.getId(), comment);
        if (app.getApplicationStatus() == ApplicationStatus.APPROVED) {
            syncInventoryOnApproval(app);
        }
        return new CreateUpdateResponse(id);
    }

    @Override
    @jakarta.transaction.Transactional
    public CreateUpdateResponse reject(java.util.UUID id, String comment) {
        HardGrn hardGrn = hardGrnRepository.findById(id)
                .orElseThrow(() -> new AppException(ApplicationErrorCode.HARD_GRN_NOT_FOUND, "HardGrn không tồn tại"));
        Application app = getApplicationOrThrow(hardGrn);

        applicationService.rejectApplication(app.getId(), comment);
        return new CreateUpdateResponse(id);
    }

    private Application getApplicationOrThrow(HardGrn hardGrn) {
        Application app = hardGrn.getApplication();
        if (app == null) {
            throw new AppException(ApplicationErrorCode.HARD_GRN_NO_APPLICATION, "HardGrn không gắn Application");
        }
        return app;
    }
}

