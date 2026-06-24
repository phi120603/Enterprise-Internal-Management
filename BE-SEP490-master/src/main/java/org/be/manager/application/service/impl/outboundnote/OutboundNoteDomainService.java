package org.be.manager.application.service.impl.outboundnote;

import lombok.RequiredArgsConstructor;
import org.be.manager.application.dto.request.application.ApplicationRequest;
import org.be.manager.application.dto.request.outboundnote.OutboundNoteItemRequest;
import org.be.manager.application.dto.request.outboundnote.CreateOutboundNoteRequest;
import org.be.manager.application.dto.request.outboundnote.UpdateOutboundNoteRequest;
import org.be.manager.enums.ApplicationStatus;
import org.be.manager.shared.dto.response.UserResponse;
import org.be.manager.application.dto.response.outboundnote.OutboundNoteDetailDto;
import org.be.manager.application.dto.response.outboundnote.OutboundNoteHardGrnDto;
import org.be.manager.application.dto.response.outboundnote.OutboundNoteItemDto;
import org.be.manager.application.dto.response.outboundnote.OutboundNoteQcDto;
import org.be.manager.application.dto.response.outboundnote.OutboundNoteRecordDto;
import org.be.manager.application.dto.response.outboundnote.OutboundNoteSketchDto;
import org.be.manager.application.dto.response.outboundnote.OutboundNoteSoftGrnDto;
import org.be.manager.application.dto.response.outboundnote.OutboundNoteTableDto;
import org.be.manager.application.dto.response.outboundnote.OutboundNoteVendorDto;
import org.be.manager.application.repository.*;
import org.be.manager.application.service.interfaces.application.IApplicationService;
import org.be.manager.application.service.interfaces.hardgrn.IHardGrnService;
import org.be.manager.application.service.interfaces.outboundnote.IOutboundNoteDomainService;
import org.be.manager.application.exception.ApplicationErrorCode;
import org.be.manager.exception.AppException;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.entity.*;
import org.be.manager.entity.Record;
import org.be.manager.enums.ApplicationType;
import org.be.manager.enums.ItemCategory;
import org.be.manager.enums.ObjectType;
import org.be.manager.imagesCloudinary.service.impl.ImageService;
import org.be.manager.inventory.repository.ItemRepository;
import org.be.manager.inventory.repository.SampleItemRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.LocalDateTime;
import java.time.ZoneOffset;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.stream.Collectors;

/**
 * Đơn nhập kho cứng — cấu trúc giống {@link ReplacementOrderService} (Application + QC).
 */
@Service
@RequiredArgsConstructor
public class OutboundNoteDomainService implements IOutboundNoteDomainService {

    private static final DateTimeFormatter ISO =
            DateTimeFormatter.ISO_OFFSET_DATE_TIME;

    private final OutboundNoteRepository outboundNoteRepository;
    private final ItemOutboundRepository itemOutboundRepository;
    private final HardGrnRepository hardGrnRepository;
    private final QCRepository qcRepository;
    private final IHardGrnService hardGrnService;
    private final IApplicationService applicationService;
    private final org.be.manager.application.repository.ApplicationRepository applicationRepository;
    private final ItemRepository itemRepository;
    private final SampleItemRepository sampleItemRepository;
    //private final org.be.manager.inventory.repository.WarehouseTransactionRepository warehouseTransactionRepository;
    private final ImageService imageService;

    @Override
    @Transactional(readOnly = true)
    public void checkUpdate(UUID id) {
        OutboundNote on = outboundNoteRepository.findById(id)
                .orElseThrow(() -> new AppException(ApplicationErrorCode.OUTBOUND_NOTE_NOT_FOUND, "Không tìm thấy đơn xuất kho"));

        Application app = on.getApplication();
        if (app == null) {
            throw new AppException(ApplicationErrorCode.OUTBOUND_NOTE_NO_APPLICATION, "Outbound Note không gắn Application");
        }
        if (app.getApplicationStatus() != ApplicationStatus.REJECTED) {
            throw new AppException(ApplicationErrorCode.OUTBOUND_NOTE_UPDATE_NOT_REJECTED, "Chỉ có thể cập nhật Outbound Note khi trạng thái là REJECTED");
        }
    }

    @Override
    @Transactional
    public CreateUpdateResponse update(UUID id, UpdateOutboundNoteRequest request) {
        checkUpdate(id);

        OutboundNote on = outboundNoteRepository.findById(id)
                .orElseThrow(() -> new AppException(ApplicationErrorCode.OUTBOUND_NOTE_NOT_FOUND, "Không tìm thấy đơn xuất kho"));

        Application app = on.getApplication();
        if (app == null) {
            throw new AppException(ApplicationErrorCode.OUTBOUND_NOTE_NO_APPLICATION, "Outbound Note không gắn Application");
        }

        // 1. Update Application Title
        app.setTitle(request.getTitle().trim());
        applicationRepository.save(app);

        // 2. Clear and repopulate items
        itemOutboundRepository.deleteAll(itemOutboundRepository.findByOutboundNote_Id(id));
        on.setNote(request.getNote());
        
        outboundNoteRepository.save(on);
        createOutboundItem(request.getItems(), on);

        // 3. Resubmit
        applicationService.resubmitApplication(app.getId());

        return new CreateUpdateResponse(id);
    }

    @Transactional(readOnly = true)
    public List<OutboundNoteTableDto> listAll(String titleFilter) {
        List<OutboundNote> rows = outboundNoteRepository.findAll();
        List<OutboundNoteTableDto> mapped =
            rows.stream()
                .map(this::toTableResponse)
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
                OutboundNoteTableDto::getCreatedAt,
                        Comparator.nullsLast(Comparator.reverseOrder())));
        return mapped;
    }

    @Transactional(readOnly = true)
    public OutboundNoteDetailDto getById(UUID id) {
        OutboundNote on =
                outboundNoteRepository
                        .findById(id)
                        .orElseThrow(
                                () ->
                                        new AppException(
                                                ApplicationErrorCode.OUTBOUND_NOTE_NOT_FOUND,
                                                "Không tìm thấy đơn xuất kho"));

        OutboundNoteTableDto table = toTableResponse(on);
        List<OutboundNoteItemDto> items = mapOutboundItems(on.getId());
        OutboundNoteDetailDto dto = new OutboundNoteDetailDto(
                table.getId(),
                table.getTitle(),
                table.getCreatedAt(),
                table.getCreatedBy(),
                table.getApplication(),
                table.getItemCategory(),
                table.getNote(),
                table.getHardGrn(),
            table.getQc(),
                items);
                return dto;
    }

    @Transactional(readOnly = true)
            public OutboundNoteDetailDto viewDetailByApplicationId(UUID id) {
        OutboundNote on =
                outboundNoteRepository
                        .findByApplicationId(id)
                        .orElseThrow(
                                () ->
                                        new AppException(
                                                ApplicationErrorCode.OUTBOUND_NOTE_NOT_FOUND,
                                                "Không tìm thấy đơn xuất kho"));

        OutboundNoteTableDto table = toTableResponse(on);
        List<OutboundNoteItemDto> items = mapOutboundItems(on.getId());
        OutboundNoteDetailDto dto = new OutboundNoteDetailDto(
                table.getId(),
                table.getTitle(),
                table.getCreatedAt(),
                table.getCreatedBy(),
                table.getApplication(),
                table.getItemCategory(),
                table.getNote(),
                table.getHardGrn(),
            table.getQc(),
                items);
            return dto;
    }

    @Override
    public ItemCategory parseItemCategory(String raw) {
        return mapCreateItemCategory(raw);
    }

    @Transactional
    public CreateUpdateResponse create(CreateOutboundNoteRequest request) {
        HardGrn hardGrn = null;
        QC qc = null;
        ItemCategory itemCategory = request.getItemCategory();

        if (itemCategory == ItemCategory.MATERIAL) {
            if (request.getQcId() != null) {
            throw new AppException(
                ApplicationErrorCode.OUTBOUND_NOTE_MATERIAL_NO_QC,
                "Không được truyền qcId cho đơn xuất kho loại nguyên liệu");
            }
            if (request.getHardGrnId() == null) {
                throw new AppException(
                        ApplicationErrorCode.OUTBOUND_NOTE_MATERIAL_NO_HARD_GRN,
                        "Đơn nhập kho cứng không được null cho đơn xuất kho loại nguyên liệu");
            }

            hardGrn = hardGrnRepository.findById(request.getHardGrnId())
                .orElseThrow(
                    () ->
                        new AppException(
                            ApplicationErrorCode.OUTBOUND_NOTE_HARD_GRN_NOT_FOUND,
                            "Không tìm thấy đơn nhập kho cứng"));

            hardGrnService.requireHardGrnApproved(hardGrn);
        } else if (itemCategory == ItemCategory.TEST_MATERIAL) {
            if (request.getHardGrnId() != null) {
            throw new AppException(
                ApplicationErrorCode.OUTBOUND_NOTE_TEST_NO_HARD_GRN,
                "Không được truyền hardGrnId cho đơn xuất kho loại kiểm thử nguyên liệu");
            }
            if (request.getQcId() == null) {
            throw new AppException(
                ApplicationErrorCode.OUTBOUND_NOTE_TEST_NO_QC,
                "QC không được null cho đơn xuất kho loại kiểm thử nguyên liệu");
            }

            qc = qcRepository.findById(request.getQcId())
                .orElseThrow(() -> new AppException(ApplicationErrorCode.OUTBOUND_NOTE_QC_NOT_FOUND, "Không tìm thấy QC"));

            requireApprovedMaterialTestQc(qc);
        } else if (request.getHardGrnId() != null || request.getQcId() != null) {
            throw new AppException(
                ApplicationErrorCode.OUTBOUND_NOTE_INVALID_PARAMS,
                "Không được truyền hardGrnId hoặc qcId cho đơn xuất kho loại này");
        }

        Application application =
                applicationService.createApplication(
                        new ApplicationRequest(
                                request.getTitle().trim(), ApplicationType.OUTBOUND_NOTE));

        OutboundNote outboundNote = new OutboundNote();

        outboundNote.setNote(request.getNote());
        outboundNote.setOutboundItemCategory(itemCategory);
        outboundNote.setApplication(application);
        outboundNote.setHardGrn(hardGrn);
        outboundNote.setQc(qc);

        OutboundNote saved = outboundNoteRepository.save(outboundNote);

        createOutboundItem(request.getItems(), saved);

        applicationService.createLog(
                application,
                "CREATE_OUTBOUND_NOTE",
                null,
                application.getApplicationStatus() != null
                        ? application.getApplicationStatus().name()
                        : null,
                "Tạo đơn xuất kho thành công",
                1,
                true,
                false
        );

        return new CreateUpdateResponse(saved.getId());
    }

    private void createOutboundItem(List<OutboundNoteItemRequest> outboundItemReqs, OutboundNote on) {
        if (on == null) {
            throw new AppException(
                    ApplicationErrorCode.OUTBOUND_NOTE_NOT_FOUND,
                    "OutboundNote không thể null");
        }

        for (OutboundNoteItemRequest req : outboundItemReqs) {
            if (req == null) {
                continue;
            }

                Item item = itemRepository
                    .findById(req.getItemId())
                    .orElseThrow(
                            () ->
                                    new AppException(
                                            ApplicationErrorCode.OUTBOUND_NOTE_ITEM_NOT_FOUND,
                                "Không tìm thấy item"));

                boolean isTest = isTestCategory(on.getOutboundItemCategory());
                if (!isTest) {
                    Warehouse warehouse = item.getWarehouse();
                    if (warehouse == null || warehouse.getId() == null) {
                        throw new AppException(
                            ApplicationErrorCode.OUTBOUND_NOTE_ITEM_NO_WAREHOUSE,
                            "Item chưa được gán kho");
                    }
                }
            ItemOutbound itemOutbound = new ItemOutbound();

            itemOutbound.setExportedQuantity(req.getExportedQuantity());
            itemOutbound.setOutboundNote(on);
                itemOutbound.setItem(item);

            if (isTest) {
                SampleItem sampleItem = sampleItemRepository.findByItem_Id(item.getId())
                        .orElseThrow(() -> new AppException(
                                ApplicationErrorCode.OUTBOUND_NOTE_SAMPLE_ITEM_NOT_FOUND,
                                "Không tìm thấy SampleItem cho: " + item.getItemName()));
                itemOutbound.setOldQuantity(sampleItem.getQuantity() != null ? sampleItem.getQuantity() : 0);
                itemOutbound.setSampleItem(sampleItem);
            } else {
                itemOutbound.setOldQuantity(item.getQuantity() != null ? item.getQuantity() : 0);
            }

            itemOutboundRepository.save(itemOutbound);
        }
    }

    private OutboundNoteTableDto toTableResponse(OutboundNote on) {
        Application app = on.getApplication();
        if (app == null) {
            throw new IllegalStateException("OutboundNote " + on.getId() + " has no application");
        }

        UserResponse createdBy = new UserResponse();
        Users creator = app.getUser();
        if (creator != null) {
            createdBy.setUserId(creator.getId());
            createdBy.setFullName(
                    creator.getFullName() != null ? creator.getFullName() : "");
        } else {
            createdBy.setUserId(null);
            createdBy.setFullName("");
        }

        HardGrn hardGrn = on.getHardGrn();
        OutboundNoteQcDto qcPart = getOutboundNoteQc(on);
        OutboundNoteHardGrnDto hardGrnPart = buildHardGrnPart(hardGrn);

        return new OutboundNoteTableDto(
                on.getId(),
                app.getTitle(),
                toIsoString(app.getCreateAt()),
                createdBy,
            applicationService.buildApplicationDto(app),
                on.getOutboundItemCategory() != null ? on.getOutboundItemCategory().name() : ItemCategory.MATERIAL.name(),
                on.getNote(),
            hardGrnPart,
            qcPart);
    }

    private OutboundNoteHardGrnDto buildHardGrnPart(HardGrn hg) {
        OutboundNoteHardGrnDto hardGrnPart = new OutboundNoteHardGrnDto();
        if (hg == null) {
            hardGrnPart.setHardGrnId(null);
            hardGrnPart.setHardGrnTitle("");
            hardGrnPart.setQc(emptyQc());
            return hardGrnPart;
        }
        hardGrnPart.setHardGrnId(hg.getId());
        Application hgApp = hg.getApplication();
        hardGrnPart.setHardGrnTitle(
                hgApp != null && hgApp.getTitle() != null ? hgApp.getTitle() : "");

        hardGrnPart.setQc(buildQcPart(hg.getQc()));
        return hardGrnPart;
    }

    private OutboundNoteQcDto getOutboundNoteQc(OutboundNote on) {
        return buildQcPart(on.getQc());
    }

    private OutboundNoteQcDto buildQcPart(QC qc) {
        if (qc == null) {
            return emptyQc();
        }

        OutboundNoteQcDto qcPart = new OutboundNoteQcDto();
        qcPart.setQcId(qc.getId());
        qcPart.setQcTitle(qc.getQcName() != null ? qc.getQcName() : "");

        SoftGrn sg = qc.getSoftGrn();
        if (sg == null) {
            qcPart.setSoftGrn(emptySoftGrn());
            return qcPart;
        }

        OutboundNoteSoftGrnDto sgPart = new OutboundNoteSoftGrnDto();
        sgPart.setSoftGrnId(sg.getId());
        Application sgApp = sg.getApplication();
        sgPart.setSoftGrnTitle(
                sgApp != null && sgApp.getTitle() != null ? sgApp.getTitle() : "");

        Record record = resolveRecordFromSoftGrn(sg);
        sgPart.setRecord(buildRecordPart(record));
        qcPart.setSoftGrn(sgPart);
        return qcPart;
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

    private void requireApprovedMaterialTestQc(QC qc) {
        Application qcApplication = qc.getApplication();
        if (qcApplication == null || qcApplication.getApplicationStatus() != ApplicationStatus.APPROVED) {
            throw new AppException(ApplicationErrorCode.OUTBOUND_NOTE_QC_NOT_APPROVED, "QC chưa được duyệt");
        }

        SoftGrn softGrn = qc.getSoftGrn();
        if (softGrn == null || softGrn.getRecord() == null) {
            throw new AppException(ApplicationErrorCode.OUTBOUND_NOTE_QC_WRONG_CATEGORY, "QC không thuộc luồng kiểm thử nguyên liệu");
        }

        if (softGrn.getRecord().getRecordItemCategory() != ItemCategory.TEST_MATERIAL) {
            throw new AppException(ApplicationErrorCode.OUTBOUND_NOTE_QC_WRONG_CATEGORY, "QC không thuộc luồng kiểm thử nguyên liệu");
        }
    }

    private OutboundNoteQcDto emptyQc() {
        OutboundNoteQcDto qcPart = new OutboundNoteQcDto();
        qcPart.setQcId(null);
        qcPart.setQcTitle("");
        qcPart.setSoftGrn(emptySoftGrn());
        return qcPart;
    }

    private OutboundNoteSoftGrnDto emptySoftGrn() {
        OutboundNoteSoftGrnDto sgPart = new OutboundNoteSoftGrnDto();
        sgPart.setSoftGrnId(null);
        sgPart.setSoftGrnTitle("");
        sgPart.setRecord(emptyRecord());
        return sgPart;
    }

    private OutboundNoteRecordDto emptyRecord() {
        OutboundNoteRecordDto r = new OutboundNoteRecordDto();
        r.setRecordId(null);
        r.setRecordTitle("");
        r.setItemCategory(ItemCategory.MATERIAL.name());
        r.setSketch(new OutboundNoteSketchDto(null, ""));
        r.setVendor(new OutboundNoteVendorDto("", ""));
        return r;
    }

    private OutboundNoteRecordDto buildRecordPart(Record record) {
        OutboundNoteRecordDto r = new OutboundNoteRecordDto();
        if (record == null) {
            return emptyRecord();
        }
        r.setRecordId(record.getId());
        Application recApp = record.getApplication();
        r.setRecordTitle(recApp != null && recApp.getTitle() != null ? recApp.getTitle() : "");
        r.setItemCategory(record.getRecordItemCategory() != null
            ? record.getRecordItemCategory().name()
            : ItemCategory.MATERIAL.name());

        TechnicalSketch sketch = firstSketch(record);
        if (sketch != null) {
            r.setSketch(
                    new OutboundNoteSketchDto(
                            sketch.getId(),
                            sketch.getTechnicalSketchName() != null
                                    ? sketch.getTechnicalSketchName()
                                    : ""));
        } else {
                r.setSketch(new OutboundNoteSketchDto(null, ""));
        }

        Subcontractor sc = record.getSubcontractor();
        if (sc != null) {
            r.setVendor(
                    new OutboundNoteVendorDto(
                            sc.getId() != null ? sc.getId().toString() : "",
                            sc.getSubcontractorName() != null ? sc.getSubcontractorName() : ""));
        } else if (record.getSupplier() != null) {
            Supplier sup = record.getSupplier();
            r.setVendor(
                    new OutboundNoteVendorDto(
                            sup.getId() != null ? sup.getId().toString() : "",
                            sup.getSupplierName() != null ? sup.getSupplierName() : ""));
        } else {
                r.setVendor(new OutboundNoteVendorDto("", ""));
        }
        return r;
    }


    public List<OutboundNoteItemDto> mapOutboundItems(UUID outboundNoteId) {
        List<ItemOutbound> rows = itemOutboundRepository.findByOutboundNote_Id(outboundNoteId);
        if (rows == null || rows.isEmpty()) {
            return List.of();
        }

        List<OutboundNoteItemDto> out = new ArrayList<>();
        for (ItemOutbound itemOutbound : rows) {
            if (itemOutbound == null) {
                continue;
            }

            OutboundNoteItemDto row = new OutboundNoteItemDto();
            row.setId(itemOutbound.getId());
            row.setOldQuantity(itemOutbound.getOldQuantity());
            row.setExportedQuantity(itemOutbound.getExportedQuantity());

            Item item = itemOutbound.getItem();
            if (item != null) {

                OutboundNoteItemDto.OutboundNoteItem itemRes = new OutboundNoteItemDto.OutboundNoteItem();
                String imageUrl = imageService.getImageUrl(item.getId().toString(), ObjectType.ITEM);

                itemRes.setItemId(item.getId());
                itemRes.setImageUrl(imageUrl);
                itemRes.setCode(item.getItemCode());
                itemRes.setName(item.getItemName());
                itemRes.setSkuCode(item.getSkuCode());
                itemRes.setItemCategory(item.getItemCategory());

                Warehouse warehouse = itemOutbound.getItem() != null ? itemOutbound.getItem().getWarehouse() : null;
                if (warehouse != null) {
                    itemRes.setWarehouse(new OutboundNoteItemDto.OutboundNoteWarehouse(warehouse.getId(), warehouse.getWarehouseName()));
                }

                row.setItem(itemRes);
            }

            out.add(row);
        }
        return out;
    }

    private static TechnicalSketch firstSketch(Record record) {
        return record.getTechnicalSketch();
    }

    @Transactional
    public void updateStockOnApproval(Application application) {
        OutboundNote on = outboundNoteRepository.findByApplicationId(application.getId())
                .orElseThrow(() -> new AppException(ApplicationErrorCode.OUTBOUND_NOTE_NOT_FOUND, "Không tìm thấy đơn xuất kho"));

        List<ItemOutbound> itemOutbounds = on.getItemOutbounds();
        if (itemOutbounds == null || itemOutbounds.isEmpty()) return;

        for (ItemOutbound itemOutbound : itemOutbounds) {
            Item item = itemOutbound.getItem();
            if (item == null) {
                continue;
            }
            int exportedQty = itemOutbound.getExportedQuantity() != null ? itemOutbound.getExportedQuantity() : 0;
            boolean isTest = isTestCategory(on.getOutboundItemCategory());
            if (isTest) {
                org.be.manager.entity.SampleItem sampleItem = sampleItemRepository
                        .findByItem_Id(item.getId())
                        .orElseThrow(() -> new AppException(ApplicationErrorCode.OUTBOUND_NOTE_SAMPLE_ITEM_NOT_FOUND,
                                "Không tìm thấy SampleItem cho: " + item.getItemName()));
                int currentSampleQty = sampleItem.getQuantity() != null ? sampleItem.getQuantity() : 0;
                if (exportedQty > currentSampleQty) {
                    throw new AppException(ApplicationErrorCode.OUTBOUND_NOTE_EXCEED_SAMPLE_QTY,
                            "Số lượng xuất (" + exportedQty + ") vượt quá số lượng mẫu (" + currentSampleQty + ") của hàng hóa: " + item.getItemName());
                }
                sampleItem.setQuantity(currentSampleQty - exportedQty);
                sampleItemRepository.save(sampleItem);
            } else {
                int currentQty = item.getQuantity() != null ? item.getQuantity() : 0;
                if (exportedQty > currentQty) {
                    throw new AppException(ApplicationErrorCode.OUTBOUND_NOTE_EXCEED_STOCK_QTY,
                            "Số lượng xuất (" + exportedQty + ") vượt quá số lượng tồn kho (" + currentQty + ") của hàng hóa: " + item.getItemName());
                }
                item.setQuantity(currentQty - exportedQty);
                item.setLastUpdate(LocalDateTime.now());
                itemRepository.save(item);
            }

//            WarehouseTransaction warehouseTransaction = new WarehouseTransaction();
//
//            warehouseTransactionRepository.save(warehouseTransaction);
        }
    }

    private static ItemCategory mapCreateItemCategory(String raw) {
        if (raw == null || raw.isBlank()) {
            return ItemCategory.MATERIAL;
        }
        try {
            return ItemCategory.valueOf(raw.trim().toUpperCase(Locale.ROOT));
        } catch (IllegalArgumentException ex) {
            throw new AppException(ApplicationErrorCode.OUTBOUND_NOTE_INVALID_ITEM_CATEGORY, "itemCategory không hợp lệ: " + raw + " (MATERIAL, PRODUCT, TEST_MATERIAL, TEST_PRODUCT)");
        }
    }

    private static boolean isTestCategory(ItemCategory category) {
        return category == ItemCategory.TEST_MATERIAL || category == ItemCategory.TEST_PRODUCT;
    }

    private static String toIsoString(LocalDateTime d) {
        if (d == null) {
            return Instant.EPOCH.atOffset(ZoneOffset.UTC).format(ISO);
        }
        return d.atOffset(ZoneOffset.UTC).format(ISO);
    }

    @Override
    @Transactional
    public CreateUpdateResponse approve(java.util.UUID id, String comment) {
        OutboundNote outboundNote = outboundNoteRepository.findById(id)
                .orElseThrow(() -> new AppException(ApplicationErrorCode.OUTBOUND_NOTE_NOT_FOUND, "Outbound Note không tồn tại"));
        Application app = getApplicationOrThrow(outboundNote);

        applicationService.approveApplication(app.getId(), comment);
        if (app.getApplicationStatus() == ApplicationStatus.APPROVED) {
            updateStockOnApproval(app);
        }
        return new CreateUpdateResponse(id);
    }

    @Override
    @Transactional
    public CreateUpdateResponse reject(java.util.UUID id, String comment) {
        OutboundNote outboundNote = outboundNoteRepository.findById(id)
                .orElseThrow(() -> new AppException(ApplicationErrorCode.OUTBOUND_NOTE_NOT_FOUND, "Outbound Note không tồn tại"));
        Application app = getApplicationOrThrow(outboundNote);

        applicationService.rejectApplication(app.getId(), comment);
        return new CreateUpdateResponse(id);
    }

    private Application getApplicationOrThrow(OutboundNote outboundNote) {
        Application app = outboundNote.getApplication();
        if (app == null) {
            throw new AppException(ApplicationErrorCode.OUTBOUND_NOTE_NO_APPLICATION, "Outbound Note không gắn Application");
        }
        return app;
    }
}
