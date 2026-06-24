package org.be.manager.application.service.impl.proposal;

import lombok.RequiredArgsConstructor;
import org.be.manager.application.dto.response.proposal.ProposalDetailPerms;
import org.be.manager.application.dto.response.proposal.ProposalTablePerms;
import org.be.manager.application.service.interfaces.proposal.IProposalPermService;
import org.be.manager.entity.DepartmentUserRole;
import org.be.manager.enums.PermissionKey;
import org.be.manager.perm.service.impl.PermService;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ProposalPermService implements IProposalPermService {

    private final PermService permService;

    @Override
    public void checkList() {
        permService.requireCurrentUserPermission(PermissionKey.PERM_APP_PROPOSAL_LIST_VIEW);
    }

    @Override
    public void checkCreate() {
    }

    @Override
    public void checkViewDetail(UUID proposalId) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_APP_PROPOSAL_DETAIL_VIEW);
    }

    @Override
    public void checkViewDetailByApplicationId(UUID applicationId) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_APP_PROPOSAL_DETAIL_VIEW);
    }

    @Override
    public void checkUpdateAndResubmit(UUID proposalId) {
    }

    @Override
    public void checkApprove(UUID proposalId) {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        boolean canReviewStep1 = permService.hasPermission(primaryRole, PermissionKey.PERM_APP_PROPOSAL_REVIEW_STEP_1);
        boolean canReviewStep2 = permService.hasPermission(primaryRole, PermissionKey.PERM_APP_PROPOSAL_REVIEW_STEP_2);
        if (!canReviewStep1 && !canReviewStep2) {
            permService.requireCurrentUserPermission(PermissionKey.PERM_APP_PROPOSAL_REVIEW_STEP_1);
        }
    }

    @Override
    public void checkReject(UUID proposalId) {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        boolean canReviewStep1 = permService.hasPermission(primaryRole, PermissionKey.PERM_APP_PROPOSAL_REVIEW_STEP_1);
        boolean canReviewStep2 = permService.hasPermission(primaryRole, PermissionKey.PERM_APP_PROPOSAL_REVIEW_STEP_2);
        if (!canReviewStep1 && !canReviewStep2) {
            permService.requireCurrentUserPermission(PermissionKey.PERM_APP_PROPOSAL_REVIEW_STEP_1);
        }
    }

    @Override
    public ProposalTablePerms buildProposalTablePerms() {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        boolean canViewDetail = permService.hasPermission(primaryRole, PermissionKey.PERM_APP_PROPOSAL_DETAIL_VIEW);
        boolean hasReviewPermission = permService.hasPermission(primaryRole, PermissionKey.PERM_APP_PROPOSAL_REVIEW_STEP_1)
            || permService.hasPermission(primaryRole, PermissionKey.PERM_APP_PROPOSAL_REVIEW_STEP_2);
        boolean enableCanUserApproveFilterAtStart = hasReviewPermission;
        boolean enableCreateByFilterAtStart = !hasReviewPermission;
        return new ProposalTablePerms(
            canViewDetail,
            enableCanUserApproveFilterAtStart,
            enableCreateByFilterAtStart);
    }

    @Override
    public ProposalDetailPerms buildProposalDetailPerms(int currentStep) {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        boolean canReview = switch (currentStep) {
            case 1 -> permService.hasPermission(primaryRole, PermissionKey.PERM_APP_PROPOSAL_REVIEW_STEP_1);
            case 2 -> permService.hasPermission(primaryRole, PermissionKey.PERM_APP_PROPOSAL_REVIEW_STEP_2);
            default -> false;
        };

        return new ProposalDetailPerms(canReview);
    }
}
