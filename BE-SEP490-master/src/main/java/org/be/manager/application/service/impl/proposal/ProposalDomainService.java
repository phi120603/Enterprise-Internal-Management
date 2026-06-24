package org.be.manager.application.service.impl.proposal;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.be.manager.application.dto.request.application.ApplicationRequest;
import org.be.manager.application.dto.request.proposal.CreateProposalRequest;
import org.be.manager.application.dto.response.proposal.ProposalDetailDto;
import org.be.manager.application.dto.response.proposal.ProposalTableDto;
import org.be.manager.application.repository.ProposalRepository;
import org.be.manager.application.service.interfaces.application.IApplicationService;
import org.be.manager.application.service.interfaces.proposal.IProposalDomainService;
import org.be.manager.application.exception.ApplicationErrorCode;
import org.be.manager.exception.AppException;
import org.be.manager.entity.*;
import org.be.manager.enums.*;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ProposalDomainService implements IProposalDomainService {

    private static final int HOD_STEP = 1;
    private static final int BOD_STEP = 2;

    private final ProposalRepository proposalRepository;
    private final IApplicationService applicationService;

    @Override
    public List<ProposalTableDto> allProposal() {
        List<Proposal> proposals = proposalRepository.findAllFull();
        return proposals.stream()
                .map(this::buildProposalTableDto)
                .toList();
    }

    @Override
    @Transactional
    public ProposalDetailDto viewDetailProposal(UUID proposalId) {
        Proposal p = proposalRepository.findFullById(proposalId)
                .orElseThrow(() -> new AppException(ApplicationErrorCode.PROPOSAL_NOT_FOUND, "Proposal không tồn tại"));
        return buildProposalDetailDto(p);
    }

    @Override
    @Transactional
    public ProposalDetailDto viewDetailProposalByApplicationId(UUID applicationId) {
        Proposal p = proposalRepository.findFullByApplicationId(applicationId)
                .orElseThrow(() -> new AppException(ApplicationErrorCode.PROPOSAL_NOT_FOUND, "Proposal không tồn tại với application này"));
        return buildProposalDetailDto(p);
    }

    @Override
    @Transactional
    public CreateUpdateResponse createProposal(CreateProposalRequest proposalRequest) {
        Application application = applicationService.createApplication(
                new ApplicationRequest(proposalRequest.getTitle(), ApplicationType.PROPOSAL));

        Proposal proposal = new Proposal();
        proposal.setProposalDescription(proposalRequest.getProposalDescription());
        proposal.setApplication(application);
        proposal.setProposalType(proposalRequest.getProposalType());

        Proposal savedProposal = proposalRepository.save(proposal);

        applicationService.createLog(
                application,
                "CREATE_PROPOSAL",
                null,
                application.getApplicationStatus() != null
                        ? application.getApplicationStatus().name()
                        : null,
                "Tạo đề xuất thành công",
                1,
                true,
                false
        );

            return new CreateUpdateResponse(savedProposal.getId());
    }

    @Override
    @Transactional
    public Proposal createProposalEntity(CreateProposalRequest request) {
        Application application = applicationService.createApplication(
            new ApplicationRequest(request.getTitle(), ApplicationType.PROPOSAL));

        Proposal proposal = new Proposal();
        proposal.setProposalDescription(request.getProposalDescription());
        proposal.setProposalType(request.getProposalType());
        proposal.setApplication(application);

        Proposal savedProposal = proposalRepository.save(proposal);

        applicationService.createLog(
                application,
                "CREATE_PROPOSAL",
                null,
                application.getApplicationStatus() != null
                        ? application.getApplicationStatus().name()
                        : null,
                "Tạo đề xuất thành công",
                1,
                true,
                false
        );

        return savedProposal;
    }

    @Override
    @Transactional
    public void updateAndResubmitProposal(UUID proposalId, String title, String proposalDescription) {
        Proposal proposal = proposalRepository.findById(proposalId)
                .orElseThrow(() -> new AppException(ApplicationErrorCode.PROPOSAL_NOT_FOUND, "Proposal không tồn tại"));

        proposal.setProposalDescription(proposalDescription);

        Application application = proposal.getApplication();
        if (application == null) {
            throw new AppException(ApplicationErrorCode.PROPOSAL_NO_APPLICATION, "Proposal không gắn Application");
        }

        application.setTitle(title);
        applicationService.resubmitApplication(application.getId());
    }

    @Override
    @Transactional
    public CreateUpdateResponse approveProposal(UUID proposalId, String comment) {
        Proposal proposal = getProposalOrThrow(proposalId);
        Application application = getApplicationOrThrow(proposal);
        int approvalStep = applicationService.approveApplication(application.getId(), comment);

        if (approvalStep == BOD_STEP) {
            markApprovedOnFinalStep(proposal);
        }
        return new CreateUpdateResponse(proposalId);
    }

    @Override
    @Transactional
    public CreateUpdateResponse rejectProposal(UUID proposalId, String comment) {
        Proposal proposal = getProposalOrThrow(proposalId);
        Application application = getApplicationOrThrow(proposal);
        int approvalStep = applicationService.rejectApplication(application.getId(), comment);

        markRejectedByStep(proposal, approvalStep);
        return new CreateUpdateResponse(proposalId);
    }

    private Proposal getProposalOrThrow(UUID proposalId) {
        return proposalRepository.findById(proposalId)
                .orElseThrow(() -> new AppException(ApplicationErrorCode.PROPOSAL_NOT_FOUND, "Proposal không tồn tại"));
    }

    private Application getApplicationOrThrow(Proposal proposal) {
        Application application = proposal.getApplication();
        if (application == null) {
            throw new AppException(ApplicationErrorCode.PROPOSAL_NO_APPLICATION, "Proposal không gắn Application");
        }
        return application;
    }

    private void markApprovedOnFinalStep(Proposal proposal) {
        switch (proposal.getProposalType()) {
            case DRAFT: {
                Draft draft = proposal.getDraft();
                if (draft != null) {
                    draft.setDraftStatus(DraftStatus.APPROVED);
                }
                break;
            }
            case SKETCH: {
                TechnicalSketch technicalSketch = proposal.getTechnicalSketch();
                if (technicalSketch != null) {
                    technicalSketch.setSketchStatus(SketchStatus.APPROVED);
                }
                break;
            }
            default:
                throw new AppException(ApplicationErrorCode.PROPOSAL_INVALID_TYPE, "Loại Proposal không hợp lệ");
        }
    }

    private void markRejectedByStep(Proposal proposal, int approvalStep) {
        switch (proposal.getProposalType()) {
            case DRAFT: {
                Draft draft = proposal.getDraft();
                if (draft != null) {
                    if (approvalStep == HOD_STEP) {
                        draft.setDraftStatus(DraftStatus.REJECTED_BY_HOD);
                    } else if (approvalStep == BOD_STEP) {
                        draft.setDraftStatus(DraftStatus.REJECTED);
                    }
                }
                break;
            }
            case SKETCH: {
                TechnicalSketch technicalSketch = proposal.getTechnicalSketch();
                if (technicalSketch != null) {
                    if (approvalStep == HOD_STEP) {
                        technicalSketch.setSketchStatus(SketchStatus.REJECTED_BY_HOD);
                    } else if (approvalStep == BOD_STEP) {
                        technicalSketch.setSketchStatus(SketchStatus.REJECTED);
                    }
                }
                break;
            }
            default:
                throw new AppException(ApplicationErrorCode.PROPOSAL_INVALID_TYPE, "Loại Proposal không hợp lệ");
        }
    }

    private ProposalTableDto buildProposalTableDto(Proposal p) {
        ProposalDetailDto detailDto = buildProposalDetailDto(p);
        ProposalTableDto dto = new ProposalTableDto();
        dto.setId(detailDto.getId());
        dto.setProposalDescription(detailDto.getProposalDescription());
        dto.setProposalType(detailDto.getProposalType());
        dto.setDraftId(detailDto.getDraftId());
        dto.setTechnicalSketchId(detailDto.getTechnicalSketchId());
        dto.setApplication(detailDto.getApplication());
        return dto;
    }

    private ProposalDetailDto buildProposalDetailDto(Proposal p) {
        ProposalDetailDto dto = new ProposalDetailDto();
        dto.setId(p.getId());
        dto.setProposalDescription(p.getProposalDescription());
        dto.setProposalType(p.getProposalType());

        if (p.getDraft() != null) {
            dto.setDraftId(p.getDraft().getId());
        } else if (p.getTechnicalSketch() != null) {
            dto.setTechnicalSketchId(p.getTechnicalSketch().getId());
        }

        Application a = p.getApplication();
        if (a != null) {
            dto.setApplication(applicationService.buildApplicationDto(a));
        }

        return dto;
    }
}
