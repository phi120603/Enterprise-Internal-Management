package org.be.manager.application.service.impl.outboundnote;

import lombok.RequiredArgsConstructor;
import org.be.manager.application.dto.request.outboundnote.CreateOutboundNoteRequest;
import org.be.manager.application.dto.request.outboundnote.UpdateOutboundNoteRequest;
import org.be.manager.application.dto.response.application.ApprovalResponse;
import org.be.manager.application.dto.response.hardgrn.HardGrnDetailDto;
import org.be.manager.application.dto.response.hardgrn.HardGrnSummaryDto;
import org.be.manager.application.dto.response.outboundnote.OutboundNoteCreateContextResponse;
import org.be.manager.application.dto.response.qc.QcDetailDto;
import org.be.manager.application.dto.response.qc.QcDetailResponse;
import org.be.manager.application.dto.response.qc.QcSummaryDto;
import org.be.manager.application.service.interfaces.qc.IQcApplicationApiDomainService;
import org.be.manager.application.service.interfaces.qc.IQcApplicationApiService;
import org.be.manager.application.dto.response.outboundnote.OutboundNoteDetailDto;
import org.be.manager.application.dto.response.outboundnote.OutboundNoteDetailResponse;
import org.be.manager.application.dto.response.outboundnote.OutboundNoteQcDto;
import org.be.manager.application.dto.response.outboundnote.OutboundNoteTableDto;
import org.be.manager.application.dto.response.outboundnote.OutboundNoteTableResponse;
import org.be.manager.application.dto.response.outboundnote.OutboundNoteUpdateContextResponse;
import org.be.manager.application.dto.response.hardgrn.HardGrnDetailResponse;
import org.be.manager.application.service.interfaces.hardgrn.IHardGrnDomainService;
import org.be.manager.application.service.interfaces.hardgrn.IHardGrnService;
import org.be.manager.application.service.interfaces.outboundnote.IOutboundNoteDomainService;
import org.be.manager.application.service.interfaces.outboundnote.IOutboundNotePermService;
import org.be.manager.application.service.interfaces.outboundnote.IOutboundNoteService;
import org.be.manager.entity.Application;
import org.be.manager.enums.ApplicationStatus;
import org.be.manager.enums.ApprovedStatus;
import org.be.manager.enums.ItemCategory;
import org.be.manager.inventory.dto.response.item.ItemTableDto;
import org.be.manager.inventory.dto.response.item.ItemSelectionListsDto;
import org.be.manager.inventory.service.interfaces.item.IItemDomainService;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchDetailDto;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchDetailResponse;
import org.be.manager.rad.service.interfaces.sketch.ITechnicalSketchDomainService;
import org.be.manager.rad.service.interfaces.sketch.ITechnicalSketchService;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.springframework.stereotype.Service;

import java.util.Comparator;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class OutboundNoteService implements IOutboundNoteService {

    private final IOutboundNoteDomainService outboundNoteDomainService;
    private final IOutboundNotePermService outboundNotePermService;
    private final IHardGrnDomainService hardGrnDomainService;
    private final IHardGrnService hardGrnService;
    private final IItemDomainService itemDomainService;
    private final ITechnicalSketchDomainService technicalSketchDomainService;
    private final ITechnicalSketchService technicalSketchService;
    private final IQcApplicationApiDomainService qcDomainService;
    private final IQcApplicationApiService qcApplicationService;

    @Override
    public OutboundNoteTableResponse listAll(String titleFilter) {
        outboundNotePermService.checkListAll();
        List<OutboundNoteTableDto> outboundNotes = outboundNoteDomainService.listAll(titleFilter);
        return new OutboundNoteTableResponse(outboundNotes, outboundNotePermService.buildOutboundNoteTablePerms());
    }

    @Override
    public OutboundNoteDetailResponse getById(UUID id) {
        outboundNotePermService.checkGetById(id);
        OutboundNoteDetailDto dto = outboundNoteDomainService.getById(id);
        return buildOutboundNoteDetailResponse(dto);
    }

    @Override
    public OutboundNoteDetailResponse viewDetailByApplicationId(UUID id) {
        outboundNotePermService.checkViewByApplicationId(id);
        OutboundNoteDetailDto dto = outboundNoteDomainService.viewDetailByApplicationId(id);
        return buildOutboundNoteDetailResponse(dto);
    }

        @Override
        public OutboundNoteCreateContextResponse getOutboundNoteCreateContext() {
        outboundNotePermService.checkCreate();

            List<HardGrnSummaryDto> hardGrnList = hardGrnDomainService.getApprovedOutboundNoteCandidates();
            List<QcSummaryDto> qcList = qcDomainService.getMaterialTestQcSummaries();
            ItemSelectionListsDto itemLists = itemDomainService.getSelectableItemLists();
            List<ItemTableDto> productList = filterNormalList(itemLists.getProductList());
            List<ItemTableDto> sampleProductList = filterSampleList(itemLists.getProductList());
            List<ItemTableDto> materialList = filterNormalList(itemLists.getMaterialList());
            List<ItemTableDto> sampleMaterialList = filterSampleList(itemLists.getMaterialList());

        return new OutboundNoteCreateContextResponse(
                    qcList,
                    hardGrnList,
            productList,
            sampleProductList,
            materialList,
            sampleMaterialList);
        }

        @Override
        public OutboundNoteUpdateContextResponse getOutboundNoteUpdateContext(UUID id) {
            outboundNotePermService.checkUpdate(id);
            outboundNoteDomainService.checkUpdate(id);

            OutboundNoteDetailDto outboundNote = outboundNoteDomainService.getById(id);

            HardGrnDetailDto hardGrn = null;
            QcDetailDto qc = null;
            TechnicalSketchDetailDto sketch = null;
            UUID hardGrnId = outboundNote.getHardGrn() != null ? outboundNote.getHardGrn().getHardGrnId() : null;
            UUID qcId = outboundNote.getQc() != null ? outboundNote.getQc().getQcId() : null;

            if (hardGrnId != null) {
                // RAW_MATERIAL flow: hardGrn non-null, qc null
                hardGrn = hardGrnDomainService.getById(hardGrnId);
                UUID sketchId = extractSketchId(hardGrn);
                if (sketchId != null) {
                    sketch = technicalSketchDomainService.viewDetailTechnical(sketchId);
                }
            } else if (qcId != null) {
                // MATERIAL_TEST flow: qc non-null, hardGrn null
                qc = qcDomainService.getDetail(qcId);
                UUID sketchId = extractSketchId(qc);
                if (sketchId != null) {
                    sketch = technicalSketchDomainService.viewDetailTechnical(sketchId);
                }
            }
            // FINISHED_PRODUCT / PRODUCT_TEST flow: both hardGrn and qc remain null

                ItemSelectionListsDto itemLists = itemDomainService.getSelectableItemLists();
                List<ItemTableDto> productList = filterNormalList(itemLists.getProductList());
                List<ItemTableDto> sampleProductList = filterSampleList(itemLists.getProductList());
                List<ItemTableDto> materialList = filterNormalList(itemLists.getMaterialList());
                List<ItemTableDto> sampleMaterialList = filterSampleList(itemLists.getMaterialList());

            return new OutboundNoteUpdateContextResponse(
                    outboundNote,
                    hardGrn,
                    qc,
                    sketch,
                    productList,
                    sampleProductList,
                    materialList,
                    sampleMaterialList);
        }

    private List<ItemTableDto> filterNormalList(List<ItemTableDto> rows) {
        if (rows == null || rows.isEmpty()) {
            return List.of();
        }
        return rows.stream()
                .filter(row -> row != null && row.getQuantity() > 0)
                .collect(Collectors.toList());
    }

    private List<ItemTableDto> filterSampleList(List<ItemTableDto> rows) {
        if (rows == null || rows.isEmpty()) {
            return List.of();
        }
        return rows.stream()
                .filter(row -> row != null && row.getSampleQuantity() > 0)
                .collect(Collectors.toList());
    }

    private OutboundNoteDetailResponse buildOutboundNoteDetailResponse(OutboundNoteDetailDto dto) {
        int currentStep = resolveCurrentStep(dto);
        boolean needReview = currentStep > 0;
        TechnicalSketchDetailResponse sketch = resolveSketchDetail(dto);
        ApplicationStatus applicationStatus = dto.getApplication() != null
            ? dto.getApplication().getApplicationStatus()
            : null;

        return new OutboundNoteDetailResponse(
                dto,
                currentStep,
                needReview,
                sketch,
            outboundNotePermService.buildOutboundNoteDetailPerms(currentStep, applicationStatus));
    }

    private int resolveCurrentStep(OutboundNoteDetailDto dto) {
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

    private TechnicalSketchDetailResponse resolveSketchDetail(OutboundNoteDetailDto dto) {
        if (dto == null || dto.getItemCategory() == null
                || (!ItemCategory.MATERIAL.name().equalsIgnoreCase(dto.getItemCategory())
                && !ItemCategory.TEST_MATERIAL.name().equalsIgnoreCase(dto.getItemCategory()))) {
            return null;
        }

        UUID sketchId = null;

        if (dto.getHardGrn() != null
                && dto.getHardGrn().getQc() != null
                && dto.getHardGrn().getQc().getSoftGrn() != null
                && dto.getHardGrn().getQc().getSoftGrn().getRecord() != null
                && dto.getHardGrn().getQc().getSoftGrn().getRecord().getSketch() != null) {
            sketchId = dto.getHardGrn().getQc().getSoftGrn().getRecord().getSketch().getSketchId();
        }

        if (sketchId == null) {
            OutboundNoteQcDto qc = dto.getQc();
            if (qc != null
                    && qc.getSoftGrn() != null
                    && qc.getSoftGrn().getRecord() != null
                    && qc.getSoftGrn().getRecord().getSketch() != null) {
                sketchId = qc.getSoftGrn().getRecord().getSketch().getSketchId();
            }
        }

        if (sketchId == null) {
            return null;
        }

        return technicalSketchService.buildDetailResponse(sketchId);
    }

    @Override
    public CreateUpdateResponse create(CreateOutboundNoteRequest request) {
        outboundNotePermService.checkCreate();
        return outboundNoteDomainService.create(request);
    }

    private UUID extractSketchId(HardGrnDetailDto hardGrn) {
        if (hardGrn == null
                || hardGrn.getQc() == null
                || hardGrn.getQc().getSoftGrn() == null
                || hardGrn.getQc().getSoftGrn().getRecord() == null
                || hardGrn.getQc().getSoftGrn().getRecord().getSketch() == null) {
            return null;
        }
        return hardGrn.getQc().getSoftGrn().getRecord().getSketch().getSketchId();
    }

    private UUID extractSketchId(QcDetailDto qc) {
        if (qc == null
                || qc.getSoftGrn() == null
                || qc.getSoftGrn().getRecord() == null
                || qc.getSoftGrn().getRecord().getSketch() == null
                || qc.getSoftGrn().getRecord().getSketch().getSketchId() == null) {
            return null;
        }

        return UUID.fromString(qc.getSoftGrn().getRecord().getSketch().getSketchId());
    }

    @Override
    public CreateUpdateResponse update(UUID id, UpdateOutboundNoteRequest request) {
        outboundNotePermService.checkUpdate(id);
        return outboundNoteDomainService.update(id, request);
    }

    @Override
    public void updateStockOnApproval(Application application) {
        outboundNoteDomainService.updateStockOnApproval(application);
    }

    @Override
    public CreateUpdateResponse approve(UUID id, String comment) {
        outboundNotePermService.checkApprove(id);
        return outboundNoteDomainService.approve(id, comment);
    }

    @Override
    public CreateUpdateResponse reject(UUID id, String comment) {
        outboundNotePermService.checkReject(id);
        return outboundNoteDomainService.reject(id, comment);
    }

    @Override
    public HardGrnDetailResponse getHardGrnDetailForCreate(UUID id) {
        outboundNotePermService.checkCreate();
        return hardGrnService.buildDetailResponse(id);
    }

    @Override
    public HardGrnDetailResponse getHardGrnDetailForUpdate(UUID id) {
        outboundNotePermService.checkUpdate(null);
        return hardGrnService.buildDetailResponse(id);
    }

    @Override
    public TechnicalSketchDetailResponse getSketchDetailForCreate(UUID id) {
        outboundNotePermService.checkCreate();
        return technicalSketchService.buildDetailResponse(id);
    }

    @Override
    public TechnicalSketchDetailResponse getSketchDetailForUpdate(UUID id) {
        outboundNotePermService.checkUpdate(null);
        return technicalSketchService.buildDetailResponse(id);
    }

    @Override
    public QcDetailResponse getQcDetailForOutboundNote(UUID qcId) {
        outboundNotePermService.checkCreate();
        return qcApplicationService.buildDetailResponse(qcId);
    }

    @Override
    public OutboundNoteDetailResponse buildDetailResponse(UUID id) {
        OutboundNoteDetailDto dto = outboundNoteDomainService.getById(id);
        return buildOutboundNoteDetailResponse(dto);
    }

}
