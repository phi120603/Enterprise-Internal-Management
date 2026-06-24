package org.be.manager.application.service.impl.proposal;

import lombok.RequiredArgsConstructor;
import org.be.manager.application.dto.request.proposal.CreateProposalRequest;
import org.be.manager.application.dto.response.application.ApprovalResponse;
import org.be.manager.application.dto.response.proposal.ProposalDetailDto;
import org.be.manager.application.dto.response.proposal.ProposalDetailResponse;
import org.be.manager.application.dto.response.proposal.ProposalTableDto;
import org.be.manager.application.dto.response.proposal.ProposalTableResponse;
import org.be.manager.application.service.interfaces.proposal.IProposalService;
import org.be.manager.application.service.interfaces.proposal.IProposalDomainService;
import org.be.manager.application.service.interfaces.proposal.IProposalPermService;
import org.be.manager.entity.Proposal;
import org.be.manager.enums.ApprovedStatus;
import org.be.manager.enums.ProposalType;
import org.be.manager.rad.dto.response.draft.DraftDetailDto;
import org.be.manager.rad.dto.response.draft.DraftDetailPerms;
import org.be.manager.rad.dto.response.draft.DraftDetailResponse;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchDetailDto;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchDetailPerms;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchDetailResponse;
import org.be.manager.rad.service.interfaces.draft.IDraftDomainService;
import org.be.manager.rad.service.interfaces.draft.IDraftPermService;
import org.be.manager.rad.service.interfaces.sketch.ITechnicalSketchDomainService;
import org.be.manager.rad.service.interfaces.sketch.ITechnicalSketchPermService;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.springframework.stereotype.Service;

import java.util.Comparator;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ProposalService implements IProposalService {

    private final IProposalDomainService proposalDomainService;
    private final IProposalPermService proposalPermService;
    private final IDraftDomainService draftDomainService;
    private final IDraftPermService draftPermService;
    private final ITechnicalSketchDomainService technicalSketchDomainService;
    private final ITechnicalSketchPermService technicalSketchPermService;

    @Override
    public ProposalTableResponse allProposal() {
        proposalPermService.checkList();
        List<ProposalTableDto> proposals = proposalDomainService.allProposal();
        return new ProposalTableResponse(proposals, proposalPermService.buildProposalTablePerms());
    }

    @Override
    public ProposalDetailResponse viewDetailProposal(UUID proposalId) {
        proposalPermService.checkViewDetail(proposalId);
        ProposalDetailDto dto = proposalDomainService.viewDetailProposal(proposalId);
        return buildProposalDetailResponse(dto);
    }

    @Override
    public ProposalDetailResponse viewDetailProposalByApplicationId(UUID applicationId) {
        proposalPermService.checkViewDetailByApplicationId(applicationId);
        ProposalDetailDto dto = proposalDomainService.viewDetailProposalByApplicationId(applicationId);
        return buildProposalDetailResponse(dto);
    }

    private ProposalDetailResponse buildProposalDetailResponse(ProposalDetailDto dto) {
        int currentStep = resolveCurrentStep(dto);
        boolean needReview = currentStep > 0;

        DraftDetailResponse draft = null;
        TechnicalSketchDetailResponse sketch = null;

        if (dto.getProposalType() == ProposalType.DRAFT && dto.getDraftId() != null) {
            DraftDetailDto draftDto = draftDomainService.viewDetailDraft(dto.getDraftId());
            DraftDetailPerms draftPerms = draftPermService.buildDraftDetailPerms(dto.getDraftId());
            draft = new DraftDetailResponse(draftDto, draftPerms);
        } else if (dto.getProposalType() == ProposalType.SKETCH && dto.getTechnicalSketchId() != null) {
            TechnicalSketchDetailDto sketchDto = technicalSketchDomainService.viewDetailTechnical(dto.getTechnicalSketchId());
            TechnicalSketchDetailPerms sketchPerms = technicalSketchPermService.buildTechnicalSketchDetailPerms(dto.getTechnicalSketchId());
            sketch = new TechnicalSketchDetailResponse(sketchDto, sketchPerms);
        }

        return new ProposalDetailResponse(
                dto,
                currentStep,
                needReview,
                draft,
                sketch,
                proposalPermService.buildProposalDetailPerms(currentStep));
    }

    private int resolveCurrentStep(ProposalDetailDto dto) {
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
    public CreateUpdateResponse createProposal(CreateProposalRequest proposalRequest) {
        proposalPermService.checkCreate();
        return proposalDomainService.createProposal(proposalRequest);
    }

    @Override
    public Proposal createProposalEntity(CreateProposalRequest request) {
        proposalPermService.checkCreate();
        return proposalDomainService.createProposalEntity(request);
    }

    @Override
    public void updateAndResubmitProposal(UUID proposalId, String title, String proposalDescription) {
        proposalPermService.checkUpdateAndResubmit(proposalId);
        proposalDomainService.updateAndResubmitProposal(proposalId, title, proposalDescription);
    }

    @Override
    public CreateUpdateResponse approveProposal(UUID proposalId, String comment) {
        proposalPermService.checkApprove(proposalId);
        return proposalDomainService.approveProposal(proposalId, comment);
    }

    @Override
    public CreateUpdateResponse rejectProposal(UUID proposalId, String comment) {
        proposalPermService.checkReject(proposalId);
        return proposalDomainService.rejectProposal(proposalId, comment);
    }
}
