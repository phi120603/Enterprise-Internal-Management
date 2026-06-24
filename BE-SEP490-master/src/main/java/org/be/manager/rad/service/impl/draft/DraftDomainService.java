package org.be.manager.rad.service.impl.draft;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.be.manager.application.dto.request.proposal.CreateProposalRequest;
import org.be.manager.application.dto.response.application.ApprovalResponse;
import org.be.manager.shared.dto.response.UserResponse;
import org.be.manager.application.service.interfaces.proposal.IProposalDomainService;
import org.be.manager.entity.Approval;
import org.be.manager.entity.Drawing;
import org.be.manager.entity.Draft;
import org.be.manager.entity.Proposal;
import org.be.manager.entity.Users;
import org.be.manager.enums.DraftStatus;
import org.be.manager.enums.DrawingStatus;
import org.be.manager.enums.ObjectType;
import org.be.manager.enums.ProposalType;
import org.be.manager.imagesCloudinary.service.impl.ImageService;
import org.be.manager.rad.dto.request.draft.CreateDraftRequest;
import org.be.manager.rad.dto.request.draft.UpdateDraftRequest;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.rad.dto.response.draft.DraftDetailDto;
import org.be.manager.rad.dto.response.draft.DraftSummaryDto;
import org.be.manager.rad.dto.response.draft.DraftTableDto;
import org.be.manager.rad.repository.DraftRepository;
import org.be.manager.rad.repository.DrawingRepository;
import org.be.manager.exception.AppException;
import org.be.manager.rad.exception.RdErrorCode;
import org.be.manager.rad.service.interfaces.draft.IDraftDomainService;
import org.be.manager.rad.service.interfaces.sketch.ITechnicalSketchDomainService;
import org.be.manager.util.AuthenticationUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDate;
import java.util.List;
import java.util.Set;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class DraftDomainService implements IDraftDomainService {

    @Autowired
    private final DraftRepository draftRepository;

    @Autowired
    private final DrawingRepository drawingRepository;

    @Autowired
    private final IProposalDomainService proposalService;

    @Autowired
    private final ImageService imageService;

    @Autowired
    private final ITechnicalSketchDomainService technicalSketchDomainService;

    @Override
    @Transactional
    public List<DraftTableDto> getAllDraft() {
        return draftRepository.listAllDraft().stream()
                .map(this::toDraftTableDto)
                .toList();
    }

    @Override
    @Transactional
    public DraftDetailDto viewDetailDraft(UUID draftId) {
        Draft draft = draftRepository.findById(draftId)
                .orElseThrow(() -> new AppException(RdErrorCode.DRAFT_NOT_FOUND, "Draft không tồn tại"));

        return toDraftDetailDto(draft);
    }

    @Override
    @Transactional
    public CreateUpdateResponse createDraft(CreateDraftRequest dto, MultipartFile file) {
        Drawing drawing = drawingRepository.findById(dto.getDrawingId())
                .orElseThrow(() -> new AppException(RdErrorCode.DRAFT_COLLECTION_NOT_FOUND, "Bộ sưu tập không tồn tại"));
        drawing.setDrawingStatus(DrawingStatus.DRAFT);

        Users user = AuthenticationUtil.getCurrentUser();

        Draft draft = new Draft();
        draft.setDraftName(dto.getDraftName());
        draft.setDraftDescription(dto.getDraftDescription());
        draft.setDrawing(drawing);

        draft.setCreateAt(LocalDate.now());
        draft.setUpdateAt(LocalDate.now());
        draft.setDraftStatus(DraftStatus.SUBMITTED);
        draft.setVersionNo(1);
        draft.setUser(user);

        Draft savedDraft = draftRepository.save(draft);

        CreateProposalRequest request = new CreateProposalRequest();
        request.setTitle("Proposal for " + savedDraft.getDraftName());
        request.setProposalDescription(savedDraft.getDraftDescription());
        request.setProposalType(ProposalType.DRAFT);

        if (file != null && !file.isEmpty()) {
            imageService.updateImage(file, draft.getId().toString(), ObjectType.DRAFT);
        }

        Proposal proposal = proposalService.createProposalEntity(request);
        proposal.setDraft(savedDraft);
        savedDraft.setProposal(proposal);

        return new CreateUpdateResponse(savedDraft.getId());
    }

    @Override
    @Transactional
    public CreateUpdateResponse updateDraft(UUID id, UpdateDraftRequest request, MultipartFile file) {
        Draft draft = draftRepository.findById(id)
                .orElseThrow(() -> new AppException(RdErrorCode.DRAFT_NOT_FOUND, "Draft không tồn tại"));
        if (draft.getDraftStatus() != DraftStatus.REJECTED_BY_HOD) {
            throw new AppException(RdErrorCode.DRAFT_EDIT_NOT_ALLOWED, "Bạn không thể chỉnh sửa bản vẽ này");
        }

        draft.setDraftName(request.getDraftName());
        draft.setDraftDescription(request.getDraftDescription());

        draft.setVersionNo(draft.getVersionNo() + 1);
        draft.setUpdateAt(LocalDate.now());
        draft.setDraftStatus(DraftStatus.SUBMITTED);

        if (file != null && !file.isEmpty()) {
            imageService.updateImage(file, draft.getId().toString(), ObjectType.DRAFT);
        }

        Proposal proposal = draft.getProposal();
        if (proposal != null) {
            proposalService.updateAndResubmitProposal(
                    proposal.getId(),
                    "Proposal for " + draft.getDraftName(),
                    draft.getDraftDescription());
        }

        return new CreateUpdateResponse(draft.getId());
    }

    @Override
    @Transactional
    public List<DraftSummaryDto> getDraftOptionsForSketchCreate() {
        return draftRepository.listAllDraft().stream()
                .filter(draft -> draft.getDraftStatus() == DraftStatus.APPROVED)
                .map(draft -> new DraftSummaryDto(draft.getId(), draft.getDraftName()))
                .toList();
    }

    @Override
    public DraftTableDto toDraftTableDto(Draft draft) {
        DraftTableDto response = new DraftTableDto();
        response.setId(draft.getId());
        response.setDraftName(draft.getDraftName());
        response.setVersionNo(draft.getVersionNo());
        response.setCreateAt(draft.getCreateAt());
        response.setUpdateAt(draft.getUpdateAt());
        response.setDraftDescription(draft.getDraftDescription());
        response.setDraftStatus(draft.getDraftStatus());
        if (draft.getDrawing() != null) {
            response.setDrawingName(draft.getDrawing().getDrawingName());
        }

        Proposal proposal = draft.getProposal();
        setDraftApprovals(response, proposal);
        if (proposal != null) {
            response.setProposalId(proposal.getId());
        }

        if (draft.getTechnicalSketches() != null) {
            response.setTechnicalSketches(draft.getTechnicalSketches().stream()
                    .map(technicalSketchDomainService::toTechnicalSketchTableDto)
                    .toList());
        }
        response.setCreateBy(toUserResponse(draft.getUser()));

        String imageUrl = imageService.getImageUrl(draft.getId().toString(), ObjectType.DRAFT);
        response.setImageUrl(imageUrl);

        return response;
    }

    @Override
    public DraftDetailDto toDraftDetailDto(Draft draft) {
        DraftDetailDto response = new DraftDetailDto();
        response.setId(draft.getId());
        response.setDraftName(draft.getDraftName());
        response.setVersionNo(draft.getVersionNo());
        response.setCreateAt(draft.getCreateAt());
        response.setUpdateAt(draft.getUpdateAt());
        response.setDraftDescription(draft.getDraftDescription());
        response.setDraftStatus(draft.getDraftStatus());
        if (draft.getDrawing() != null) {
            response.setDrawingId(draft.getDrawing().getId());
            response.setDrawingName(draft.getDrawing().getDrawingName());
        }

        Proposal proposal = draft.getProposal();
        setDraftApprovals(response, proposal);
        if (proposal != null) {
            response.setProposalId(proposal.getId());
        }

        if (draft.getTechnicalSketches() != null) {
            response.setTechnicalSketches(draft.getTechnicalSketches().stream()
                    .map(technicalSketchDomainService::toTechnicalSketchTableDto)
                    .toList());
        }
        response.setCreateBy(toUserResponse(draft.getUser()));

        String imageUrl = imageService.getImageUrl(draft.getId().toString(), ObjectType.DRAFT);
        response.setImageUrl(imageUrl);

        return response;
    }

    private void setDraftApprovals(DraftTableDto response, Proposal proposal) {
        Set<Approval> approvals = getApprovals(proposal);
        if (approvals != null) {
            response.setApproval(approvals.stream()
                    .map(this::toApprovalResponse)
                    .toList());
        }
    }

    private void setDraftApprovals(DraftDetailDto response, Proposal proposal) {
        Set<Approval> approvals = getApprovals(proposal);
        if (approvals != null) {
            response.setApproval(approvals.stream()
                    .map(this::toApprovalResponse)
                    .toList());
        }
    }

    private Set<Approval> getApprovals(Proposal proposal) {
        if (proposal == null || proposal.getApplication() == null) {
            return null;
        }

        return proposal.getApplication().getApprovals();
    }

    private ApprovalResponse toApprovalResponse(Approval approval) {
        ApprovalResponse response = new ApprovalResponse();
        response.setStepNo(approval.getStepNo());
        response.setApprovedAt(approval.getApprovedAt());
        response.setApprovalStatus(approval.getApprovalStatus());
        response.setComment(approval.getComment());
        response.setApprovedBy(toUserResponse(approval.getUser()));
        return response;
    }

    private UserResponse toUserResponse(Users user) {
        if (user == null) {
            return null;
        }

        UserResponse response = new UserResponse();
        response.setUserId(user.getId());
        response.setFullName(user.getFullName());
        return response;
    }
}
