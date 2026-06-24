package org.be.manager.application.service.impl.record;

import lombok.RequiredArgsConstructor;
import org.be.manager.application.dto.response.application.ApprovalResponse;
import org.be.manager.application.dto.request.record.CreateRecordRequest;
import org.be.manager.application.dto.response.outboundnote.OutboundNoteDetailResponse;
import org.be.manager.application.dto.response.outboundnote.OutboundNoteSummaryDto;
import org.be.manager.application.dto.response.record.RecordCreateContextResponse;
import org.be.manager.application.dto.response.record.RecordDetailDto;
import org.be.manager.application.dto.response.record.RecordDetailResponse;
import org.be.manager.application.dto.response.record.RecordTableDto;
import org.be.manager.application.dto.response.record.RecordTableResponse;
import org.be.manager.application.service.interfaces.outboundnote.IOutboundNoteService;
import org.be.manager.application.service.interfaces.record.IRecordDomainService;
import org.be.manager.application.service.interfaces.record.IRecordPermService;
import org.be.manager.application.service.interfaces.record.IRecordService;
import org.be.manager.application.repository.OutboundNoteRepository;
import org.be.manager.application.repository.RecordRepository;
import org.be.manager.bod.dto.response.vendor.VendorDetailResponse;
import org.be.manager.bod.dto.response.vendor.VendorSummaryDto;
import org.be.manager.bod.service.interfaces.vendor.IVendorDomainService;
import org.be.manager.bod.service.interfaces.vendor.IVendorService;
import org.be.manager.enums.ApprovedStatus;
import org.be.manager.enums.ApplicationStatus;
import org.be.manager.enums.ItemCategory;
import org.be.manager.enums.PartyType;
import org.be.manager.enums.SketchStatus;
import org.be.manager.inventory.repository.ItemRepository;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchDetailResponse;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchSummaryDto;
import org.be.manager.rad.service.interfaces.sketch.ITechnicalSketchDomainService;
import org.be.manager.rad.service.interfaces.sketch.ITechnicalSketchService;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.Comparator;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class RecordService implements IRecordService {

    private final IRecordDomainService recordDomainService;
    private final IRecordPermService recordPermService;
    private final ITechnicalSketchDomainService technicalSketchDomainService;
    private final ITechnicalSketchService technicalSketchService;
    private final IVendorDomainService vendorDomainService;
    private final IVendorService vendorService;
    private final ItemRepository itemRepository;
    private final OutboundNoteRepository outboundNoteRepository;
    private final RecordRepository recordRepository;
    private final IOutboundNoteService outboundNoteService;

    @Override
    public RecordTableResponse listRecords() {
        recordPermService.checkList();
        List<RecordTableDto> records = recordDomainService.listRecords();
        return new RecordTableResponse(records, recordPermService.buildRecordTablePerms());
    }

    @Override
    public RecordDetailResponse getRecordById(UUID id) {
        recordPermService.checkGetById(id);
        RecordDetailDto dto = recordDomainService.getRecordById(id);
        return buildRecordDetailResponse(dto);
    }

    @Override
    public RecordDetailResponse viewDetailRecordByApplicationId(UUID id) {
        recordPermService.checkViewByApplicationId(id);
        RecordDetailDto dto = recordDomainService.viewDetailRecordByApplicationId(id);
        return buildRecordDetailResponse(dto);
    }

    @Override
    public RecordCreateContextResponse getRecordCreateContext() {
        recordPermService.checkCreate();

        List<TechnicalSketchSummaryDto> sketchList =
                technicalSketchDomainService.getAllSketchSummaries().stream()
                        .filter(this::isApprovedSketch)
                        .toList();
        List<VendorSummaryDto> vendors = vendorDomainService.getAllVendorSummaries();

        List<VendorSummaryDto> subcontractorVendorList =
                vendors.stream()
                        .filter(v -> v.getVendorType() == PartyType.SUBCONTRACTOR)
                        .toList();

        List<VendorSummaryDto> supplierVendorList =
                vendors.stream().filter(v -> v.getVendorType() == PartyType.SUPPLIER).toList();

        Set<UUID> usedOutboundNoteIds = new HashSet<>(recordRepository.findUsedOutboundNoteIds());

        List<OutboundNoteSummaryDto> materialOutboundNoteList =
                outboundNoteRepository.findAll().stream()
                        .filter(on -> on.getOutboundItemCategory() == ItemCategory.MATERIAL
                                && on.getApplication() != null
                    && on.getApplication().getApplicationStatus() == ApplicationStatus.APPROVED
                    && !usedOutboundNoteIds.contains(on.getId()))
                        .map(on -> new OutboundNoteSummaryDto(
                                on.getId(),
                                on.getApplication().getTitle(),
                                on.getApplication().getApplicationStatus(),
                            on.getOutboundItemCategory(),
                            usedOutboundNoteIds.contains(on.getId())))
                        .toList();

        List<OutboundNoteSummaryDto> testMaterialOutboundNoteList =
                outboundNoteRepository.findAll().stream()
                .filter(on -> on.getOutboundItemCategory() == ItemCategory.TEST_MATERIAL
                                && on.getApplication() != null
                    && on.getApplication().getApplicationStatus() == ApplicationStatus.APPROVED
                    && !usedOutboundNoteIds.contains(on.getId()))
                        .map(on -> new OutboundNoteSummaryDto(
                                on.getId(),
                                on.getApplication().getTitle(),
                                on.getApplication().getApplicationStatus(),
                            on.getOutboundItemCategory(),
                            usedOutboundNoteIds.contains(on.getId())))
                        .toList();

        return new RecordCreateContextResponse(
                sketchList,
                materialOutboundNoteList,
                testMaterialOutboundNoteList,
                subcontractorVendorList,
                supplierVendorList,
                itemRepository.existsByItemCategory(ItemCategory.MATERIAL),
                itemRepository.existsByItemCategory(ItemCategory.PRODUCT));
    }

    private boolean isApprovedSketch(TechnicalSketchSummaryDto sketchSummaryDto) {
        return sketchSummaryDto != null && sketchSummaryDto.getSketchStatus() == SketchStatus.APPROVED;
    }

    private RecordDetailResponse buildRecordDetailResponse(RecordDetailDto dto) {
        int currentStep = resolveCurrentStep(dto);
        boolean needReview = currentStep > 0;
        TechnicalSketchDetailResponse sketch = resolveSketchDetail(dto);
        return new RecordDetailResponse(
                dto,
                currentStep,
                needReview,
                sketch,
            recordPermService.buildRecordDetailPerms(currentStep));
    }

    private TechnicalSketchDetailResponse resolveSketchDetail(RecordDetailDto dto) {
        if (dto == null || dto.getTechnicalSketch() == null || dto.getTechnicalSketch().getSketchId() == null) {
            return null;
        }
        return technicalSketchService.buildDetailResponse(dto.getTechnicalSketch().getSketchId());
    }

    private int resolveCurrentStep(RecordDetailDto dto) {
        if (dto.getApplication() == null || dto.getApplication().getApproval() == null) {
            return 0;
        }

        return dto.getApplication().getApproval().stream()
                .filter(a -> a != null && a.getStepNo() != null)
                .filter(this::isUnfinishedApproval)
                .min(Comparator.comparing(ApprovalResponse::getStepNo))
                .map(ApprovalResponse::getStepNo)
                .orElse(0);
    }

    private boolean isUnfinishedApproval(ApprovalResponse approvalResponse) {
        return approvalResponse.getApprovalStatus() == ApprovedStatus.PENDING
                || approvalResponse.getApprovalStatus() == ApprovedStatus.IN_PROGRESS;
    }

    @Override
    public CreateUpdateResponse createRecord(CreateRecordRequest request, MultipartFile file) {
        recordPermService.checkCreate();
        return recordDomainService.createRecord(request, file);
    }

    @Override
    public CreateUpdateResponse approve(UUID id, String comment) {
        recordPermService.checkApprove(id);
        return recordDomainService.approve(id, comment);
    }

    @Override
    public CreateUpdateResponse reject(UUID id, String comment) {
        recordPermService.checkReject(id);
        return recordDomainService.reject(id, comment);
    }

    @Override
    public OutboundNoteDetailResponse getOutboundNoteDetailForCreate(UUID id) {
        recordPermService.checkCreate();
        return outboundNoteService.buildDetailResponse(id);
    }

    @Override
    public TechnicalSketchDetailResponse getSketchDetailForCreate(UUID id) {
        recordPermService.checkCreate();
        return technicalSketchService.buildDetailResponse(id);
    }

    @Override
    public VendorDetailResponse getVendorDetailForCreate(UUID id) {
        recordPermService.checkCreate();
        return vendorService.buildDetailResponse(id);
    }
}
