package org.be.manager.application.service.impl.record;

import lombok.RequiredArgsConstructor;
import org.be.manager.application.dto.request.application.ApplicationRequest;
import org.be.manager.application.dto.request.record.CreateRecordRequest;
import org.be.manager.application.dto.request.record.RecordVendorRequest;
import org.be.manager.application.dto.response.record.RecordDetailDto;
import org.be.manager.application.dto.response.record.RecordSummaryDto;
import org.be.manager.application.dto.response.record.RecordTableDto;
import org.be.manager.application.mapper.RecordMapper;
import org.be.manager.application.repository.ProposalPaymentRepository;
import org.be.manager.application.repository.RecordRepository;
import org.be.manager.application.repository.OutboundNoteRepository;
import org.be.manager.application.repository.SubcontractorRepository;
import org.be.manager.application.repository.SupplierRepository;
import org.be.manager.application.service.interfaces.application.IApplicationDomainService;
import org.be.manager.application.service.interfaces.record.IRecordDomainService;
import org.be.manager.application.exception.ApplicationErrorCode;
import org.be.manager.exception.AppException;
import org.be.manager.bod.repository.PartyRepository;
import org.be.manager.entity.Application;
import org.be.manager.entity.OutboundNote;
import org.be.manager.entity.Party;
import org.be.manager.entity.ProposalPayment;
import org.be.manager.entity.Record;
import org.be.manager.entity.Subcontractor;
import org.be.manager.entity.Supplier;
import org.be.manager.entity.TechnicalSketch;
import org.be.manager.enums.*;
import org.be.manager.imagesCloudinary.service.impl.ImageService;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.util.CommonUtil;
import org.be.manager.rad.repository.TechnicalSketchRepository;
import org.be.manager.inventory.repository.ItemRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class RecordDomainService implements IRecordDomainService {

    private final RecordRepository recordRepository;
    private final IApplicationDomainService applicationService;
    private final TechnicalSketchRepository technicalSketchRepository;
    private final SubcontractorRepository subcontractorRepository;
    private final SupplierRepository supplierRepository;
    private final PartyRepository partyRepository;
    private final ProposalPaymentRepository proposalPaymentRepository;
    private final ImageService imageService;
    private final RecordMapper recordMapper;
    private final ItemRepository itemRepository;
    private final OutboundNoteRepository outboundNoteRepository;

    @Transactional
    public CreateUpdateResponse createRecord(CreateRecordRequest request, MultipartFile file) {
        Application application =
                applicationService.createApplication(
                        new ApplicationRequest(request.getName(), ApplicationType.RECORD));

        ItemCategory category = request.getItemCategory();
        if (category == ItemCategory.MATERIAL || category == ItemCategory.PRODUCT) {
            if (!itemRepository.existsByItemCategory(category)) {
                throw new AppException(
                        ApplicationErrorCode.RECORD_NO_ITEM_IN_CATEGORY,
                        "Không thể tạo biên bản với loại "
                                + category.name()
                                + " — chưa có item nào thuộc loại này trong hệ thống");
            }
        }

        Record record = new Record();
        record.setApplication(application);
        record.setRecordType(RecordType.valueOf(request.getType().trim()));
        record.setRecordItemCategory(request.getItemCategory());

        RecordVendorRequest v = request.getVendor();
        if ("SUBCONTRACTOR".equalsIgnoreCase(v.getType())) {
            record.setSubcontractor(resolveSubcontractor(v));
            record.setSupplier(null);
        } else if ("SUPPLIER".equalsIgnoreCase(v.getType())) {
            record.setSupplier(resolveSupplier(v));
            record.setSubcontractor(null);
        } else {
            throw new AppException(ApplicationErrorCode.RECORD_VENDOR_INVALID_TYPE, "vendor.type phải là SUBCONTRACTOR hoặc SUPPLIER");
        }

        if (request.getOutboundNoteId() != null) {
            if (category != ItemCategory.PRODUCT && category != ItemCategory.TEST_PRODUCT) {
                throw new AppException(ApplicationErrorCode.RECORD_OUTBOUND_NOTE_NOT_PRODUCT_CATEGORY,
                "outboundNoteId chỉ áp dụng cho biên bản loại PRODUCT hoặc TEST_PRODUCT");
            }
            OutboundNote outboundNote = outboundNoteRepository.findById(request.getOutboundNoteId())
                    .orElseThrow(() -> new AppException(ApplicationErrorCode.RECORD_OUTBOUND_NOTE_NOT_FOUND,
                            "Không tìm thấy đơn xuất kho: " + request.getOutboundNoteId()));
            if (recordRepository.existsByOutboundNote_Id(outboundNote.getId())) {
                throw new AppException(
                        ApplicationErrorCode.RECORD_OUTBOUND_NOTE_ALREADY_USED,
                        "Đơn xuất kho này đã được dùng để tạo biên bản khác");
            }
            ItemCategory expectedCat = (category == ItemCategory.TEST_PRODUCT)
                ? ItemCategory.TEST_MATERIAL : ItemCategory.MATERIAL;
            if (outboundNote.getOutboundItemCategory() != expectedCat) {
                throw new AppException(ApplicationErrorCode.RECORD_OUTBOUND_NOTE_WRONG_CATEGORY,
                        "Đơn xuất kho phải thuộc loại " + expectedCat.name()
                                + " để liên kết với biên bản " + category.name());
            }
            Application onApp = outboundNote.getApplication();
            if (onApp == null || onApp.getApplicationStatus() != ApplicationStatus.APPROVED) {
                throw new AppException(ApplicationErrorCode.RECORD_OUTBOUND_NOTE_NOT_APPROVED,
                        "Đơn xuất kho phải được duyệt (APPROVED) trước khi liên kết với biên bản");
            }
            record.setOutboundNote(outboundNote);
        }

        Record saved = recordRepository.save(record);
        TechnicalSketch sketch = technicalSketchRepository
                .findById(request.getTechnicalSketchId())
                .orElseThrow(() -> new AppException(ApplicationErrorCode.RECORD_SKETCH_NOT_FOUND, "Không tìm thấy Technical Sketch"));

        saved.setTechnicalSketch(sketch);

        if (request.getPaymentAmount() != null) {
            ProposalPayment payment = new ProposalPayment();
            payment.setApplication(application);
            payment.setDescription("Record");
            payment.setAmount(CommonUtil.formatPaymentAmount(request.getPaymentAmount()));
            payment.setCurrency("VND");
            proposalPaymentRepository.save(payment);
        }

        applicationService.createLog(
                application,
                "CREATE_RECORD",
                null,
                application.getApplicationStatus() != null
                        ? application.getApplicationStatus().name()
                        : null,
                buildRecordCreateLogNote(saved, request),
                1,
                true,
                false
        );

        if (file != null && !file.isEmpty()) {
            imageService.updateImage(file, saved.getId().toString(), ObjectType.RECORD);
        }

        return new CreateUpdateResponse(saved.getId());
    }

    private String buildRecordCreateLogNote(Record record, CreateRecordRequest request) {
        String recordId = record != null && record.getId() != null ? record.getId().toString() : "";
        String sketchId = request.getTechnicalSketchId() != null ? request.getTechnicalSketchId().toString() : "";
        String vendorType =
                request.getVendor() != null && request.getVendor().getType() != null
                        ? request.getVendor().getType()
                        : "";
        String itemCategory = request.getItemCategory() != null ? request.getItemCategory().name() : "";
        return "Tạo biên bản thành công"
                + " | recordId=" + recordId
                + " | technicalSketchId=" + sketchId
                + " | vendorType=" + vendorType
                + " | itemCategory=" + itemCategory;
    }

    private Subcontractor resolveSubcontractor(RecordVendorRequest v) {
        if (v.getId() != null && !v.getId().isBlank()) {
            UUID vid = UUID.fromString(v.getId().trim());
            Subcontractor subcontractor = subcontractorRepository.findById(vid).orElse(null);
            if (subcontractor != null) {
                return subcontractor;
            }

            Party party = partyRepository.findById(vid).orElse(null);
            if (party != null) {
                if (party.getPartyType() != PartyType.SUBCONTRACTOR) {
                    throw new AppException(ApplicationErrorCode.RECORD_VENDOR_NOT_SUBCONTRACTOR, "vendor.id không thuộc loại SUBCONTRACTOR: " + vid);
                }
                if (party.getPartyStatus() == PartyStatus.INACTIVE) {
                    throw new AppException(ApplicationErrorCode.RECORD_VENDOR_NOT_ACTIVE, "Vendor is not active");
                }
                return subcontractorRepository
                        .findFirstByParty_Id(vid)
                        .orElseGet(() -> createSubcontractorFromParty(party));
            }

            throw new AppException(ApplicationErrorCode.RECORD_SUBCONTRACTOR_NOT_FOUND, "Không tìm thấy Subcontractor/Vendor: " + vid);
        }
        if (v.getName() == null || v.getName().isBlank()) {
            throw new AppException(ApplicationErrorCode.RECORD_SUBCONTRACTOR_NAME_EMPTY, "Tên nhà thầu phụ không được để trống");
        }

        // Create a PENDING Party first so it's not immediately selectable until Record is approved
        Party party = new Party();
        party.setPartyName(v.getName().trim());
        party.setPartyAddress(CommonUtil.nvl(v.getAddress()));
        party.setPartyNumberPhone(CommonUtil.nvl(v.getPhone()));
        party.setPartyType(PartyType.SUBCONTRACTOR);
        party.setPartyStatus(PartyStatus.PENDING);
        party.setCreateAt(java.time.LocalDate.now());
        party.setDescription(v.getDescription().trim());
        party = partyRepository.save(party);

        Subcontractor sc = new Subcontractor();
        sc.setParty(party);
        sc.setSubcontractorName(v.getName().trim());
        sc.setSubcontractorAddress(CommonUtil.nvl(v.getAddress()));
        sc.setSubcontractorDescription(CommonUtil.nvl(v.getDescription()));
        sc.setSubcontractorNumberPhone(CommonUtil.nvl(v.getPhone()));
        sc.setCreateAt(LocalDateTime.now());
        sc.setSubcontractorStatus(SubcontractorStatus.ACTIVE);
        return subcontractorRepository.save(sc);
    }

    private Supplier resolveSupplier(RecordVendorRequest v) {
        if (v.getId() != null && !v.getId().isBlank()) {
            UUID vid = UUID.fromString(v.getId().trim());
            Supplier supplier = supplierRepository.findById(vid).orElse(null);
            if (supplier != null) {
                return supplier;
            }

            Party party = partyRepository.findById(vid).orElse(null);
            if (party != null) {
                if (party.getPartyType() != PartyType.SUPPLIER) {
                    throw new AppException(ApplicationErrorCode.RECORD_VENDOR_NOT_SUPPLIER, "vendor.id không thuộc loại SUPPLIER: " + vid);
                }
                if (party.getPartyStatus() == PartyStatus.INACTIVE) {
                    throw new AppException(ApplicationErrorCode.RECORD_VENDOR_NOT_ACTIVE, "Vendor is not active");
                }
                return supplierRepository
                        .findFirstByParty_Id(vid)
                        .orElseGet(() -> createSupplierFromParty(party));
            }

            throw new AppException(ApplicationErrorCode.RECORD_SUPPLIER_NOT_FOUND, "Không tìm thấy Supplier/Vendor: " + vid);
        }
        if (v.getName() == null || v.getName().isBlank()) {
            throw new AppException(ApplicationErrorCode.RECORD_SUPPLIER_NAME_EMPTY, "Tên nhà cung cấp không được để trống");
        }

        // Create a PENDING Party first so it's not immediately selectable until Record is approved
        Party party = new Party();
        party.setPartyName(v.getName().trim());
        party.setPartyAddress(CommonUtil.nvl(v.getAddress()));
        party.setPartyNumberPhone(CommonUtil.nvl(v.getPhone()));
        party.setPartyType(PartyType.SUPPLIER);
        party.setPartyStatus(PartyStatus.PENDING);
        party.setCreateAt(java.time.LocalDate.now());
        party.setDescription(v.getDescription().trim());
        party = partyRepository.save(party);

        Supplier s = new Supplier();
        s.setParty(party);
        s.setSupplierName(v.getName().trim());
        s.setSupplierAddress(CommonUtil.nvl(v.getAddress()));
        s.setSupplierDescription(CommonUtil.nvl(v.getDescription()));
        s.setSupplierNumberPhone(CommonUtil.nvl(v.getPhone()));
        s.setCreateAt(LocalDateTime.now());
        s.setSupplierStatus(SupplierStatus.ACTIVE);
        return supplierRepository.save(s);
    }

    private Subcontractor createSubcontractorFromParty(Party party) {
        Subcontractor sc = new Subcontractor();
        sc.setParty(party);
        sc.setSubcontractorName(CommonUtil.nvl(party.getPartyName()));
        sc.setSubcontractorAddress(CommonUtil.nvl(party.getPartyAddress()));
        sc.setSubcontractorDescription(CommonUtil.nvl(party.getDescription()));
        sc.setSubcontractorNumberPhone(CommonUtil.nvl(party.getPartyNumberPhone()));
        sc.setCreateAt(LocalDateTime.now());
        sc.setSubcontractorStatus(SubcontractorStatus.ACTIVE);
        return subcontractorRepository.save(sc);
    }

    private Supplier createSupplierFromParty(Party party) {
        Supplier s = new Supplier();
        s.setParty(party);
        s.setSupplierName(CommonUtil.nvl(party.getPartyName()));
        s.setSupplierAddress(CommonUtil.nvl(party.getPartyAddress()));
        s.setSupplierDescription(CommonUtil.nvl(party.getDescription()));
        s.setSupplierNumberPhone(CommonUtil.nvl(party.getPartyNumberPhone()));
        s.setCreateAt(LocalDateTime.now());
        s.setSupplierStatus(SupplierStatus.ACTIVE);
        return supplierRepository.save(s);
    }

    @Transactional(readOnly = true)
    public List<RecordTableDto> listRecords() {
        return recordRepository.findAllWithListDetails().stream()
                .map(recordMapper::toTableResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<RecordSummaryDto> getRecordSummariesForSoftGrnCreate() {
        return listRecords().stream()
                .filter(this::isAvailableForSoftGrn)
                .map(this::toRecordSummary)
                .toList();
    }

    @Transactional(readOnly = true)
    public RecordDetailDto getRecordById(UUID id) {
        Record record =
                recordRepository
                        .findDetailById(id)
                        .orElseThrow(
                                () ->
                                        new AppException(
                                                ApplicationErrorCode.RECORD_NOT_FOUND,
                                                "Không tìm thấy biên bản"));
        double paymentAmount = resolvePaymentAmount(record.getApplication().getId());
        return recordMapper.mapToDetailResponse(record, paymentAmount);
    }

    @Transactional(readOnly = true)
    public RecordDetailDto viewDetailRecordByApplicationId(UUID id) {
        Record record =
                recordRepository
                        .findDetailByApplicationId(id)
                        .orElseThrow(
                                () ->
                                        new AppException(
                                                ApplicationErrorCode.RECORD_NOT_FOUND,
                                                "Không tìm thấy biên bản"));
        double paymentAmount = resolvePaymentAmount(record.getApplication().getId());
        return recordMapper.mapToDetailResponse(record, paymentAmount);
    }

    private double resolvePaymentAmount(UUID applicationId) {
        List<ProposalPayment> payments =
                proposalPaymentRepository.findByApplication_IdOrderByIdAsc(applicationId);
        if (payments.isEmpty()) {
            return 0.0;
        }
        String raw = payments.get(0).getAmount();
        if (raw == null || raw.isBlank()) {
            return 0.0;
        }
        try {
            return Double.parseDouble(raw.replace(',', '.').trim());
        } catch (NumberFormatException e) {
            return 0.0;
        }
    }

    private boolean isAvailableForSoftGrn(RecordTableDto record) {
        return record != null
                && record.getApplication() != null
                && record.getApplication().getApplicationStatus() == ApplicationStatus.APPROVED
                && !record.isSoftGrnCreated();
    }

    private RecordSummaryDto toRecordSummary(RecordTableDto record) {
        return new RecordSummaryDto(
                record.getId(),
                record.getName(),
                record.getApplication() != null ? record.getApplication().getApplicationStatus() : null,
                record.isSoftGrnCreated());
    }

    @Override
    @Transactional
    public CreateUpdateResponse approve(UUID id, String comment) {
        Record record = recordRepository.findDetailById(id)
                .orElseThrow(() -> new AppException(ApplicationErrorCode.RECORD_NOT_FOUND, "Biên bản không tồn tại"));
        Application app = getApplicationOrThrow(record);

        applicationService.approveApplication(app.getId(), comment);
        if (app.getApplicationStatus() == ApplicationStatus.APPROVED) {
            activateVendorIfPending(record);
        }
        return new CreateUpdateResponse(id);
    }

    @Override
    @Transactional
    public CreateUpdateResponse reject(UUID id, String comment) {
        Record record = recordRepository.findDetailById(id)
                .orElseThrow(() -> new AppException(ApplicationErrorCode.RECORD_NOT_FOUND, "Biên bản không tồn tại"));
        Application app = getApplicationOrThrow(record);

        applicationService.rejectApplication(app.getId(), comment);
        return new CreateUpdateResponse(id);
    }

    private Application getApplicationOrThrow(Record record) {
        Application app = record.getApplication();
        if (app == null) {
            throw new AppException(ApplicationErrorCode.RECORD_NO_APPLICATION, "Biên bản không gắn Application");
        }
        return app;
    }

    private void activateVendorIfPending(Record record) {
        Party party = null;
        if (record.getSubcontractor() != null) {
            party = record.getSubcontractor().getParty();
        } else if (record.getSupplier() != null) {
            party = record.getSupplier().getParty();
        }
        if (party != null && party.getPartyStatus() == PartyStatus.PENDING) {
            party.setPartyStatus(PartyStatus.ACTIVE);
            partyRepository.save(party);
        }
    }

}
