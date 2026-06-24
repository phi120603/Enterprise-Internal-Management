package org.be.manager.application.service.impl.application;

import lombok.RequiredArgsConstructor;
import org.be.manager.application.dto.response.application.ApplicationPerms;
import org.be.manager.application.service.interfaces.application.IApplicationPermService;
import org.be.manager.entity.DepartmentUserRole;
import org.be.manager.enums.ApplicationType;
import org.be.manager.enums.PermissionKey;
import org.be.manager.perm.service.impl.PermService;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ApplicationPermService implements IApplicationPermService {

    private final PermService permService;

    @Override
    public void checkApplicationList() {
        permService.requireCurrentUserPermission(PermissionKey.PERM_APP_APPLICATION_LIST_VIEW);
    }

    @Override
    public ApplicationPerms buildApplicationPerms() {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        boolean viewProposalDetail = permService.hasPermission(primaryRole, PermissionKey.PERM_APP_PROPOSAL_DETAIL_VIEW);
        boolean viewRecordDetail = permService.hasPermission(primaryRole, PermissionKey.PERM_APP_RECORD_DETAIL_VIEW);
        boolean viewSoftGrnDetail = permService.hasPermission(primaryRole, PermissionKey.PERM_APP_SOFT_GRN_DETAIL_VIEW);
        boolean viewQcDetail = permService.hasPermission(primaryRole, PermissionKey.PERM_APP_QC_DETAIL_VIEW);
        boolean viewReplacementOrderDetail = permService.hasPermission(primaryRole, PermissionKey.PERM_APP_REPLACEMENT_ORDER_DETAIL_VIEW);
        boolean viewHardGrnDetail = permService.hasPermission(primaryRole, PermissionKey.PERM_APP_HARD_GRN_DETAIL_VIEW);
        boolean viewOutboundNoteDetail = permService.hasPermission(primaryRole, PermissionKey.PERM_APP_OUTBOUND_NOTE_DETAIL_VIEW);

        boolean hasAnyReviewPermission =
            permService.hasPermission(primaryRole, PermissionKey.PERM_APP_PROPOSAL_REVIEW_STEP_1)
                || permService.hasPermission(primaryRole, PermissionKey.PERM_APP_PROPOSAL_REVIEW_STEP_2)
                || permService.hasPermission(primaryRole, PermissionKey.PERM_APP_RECORD_REVIEW_STEP_1)
                || permService.hasPermission(primaryRole, PermissionKey.PERM_APP_SOFT_GRN_REVIEW_STEP_1)
                || permService.hasPermission(primaryRole, PermissionKey.PERM_APP_QC_REVIEW_STEP_1)
                || permService.hasPermission(primaryRole, PermissionKey.PERM_APP_REPLACEMENT_ORDER_REVIEW_STEP_1)
                || permService.hasPermission(primaryRole, PermissionKey.PERM_APP_HARD_GRN_REVIEW_STEP_1)
                || permService.hasPermission(primaryRole, PermissionKey.PERM_APP_OUTBOUND_NOTE_REVIEW_STEP_1);

        boolean enableCanUserApproveFilterAtStart = hasAnyReviewPermission;
        boolean enableCreateByFilterAtStart = !hasAnyReviewPermission;

        return new ApplicationPerms(
                viewProposalDetail,
                viewRecordDetail,
                viewSoftGrnDetail,
                viewQcDetail,
                viewReplacementOrderDetail,
                viewHardGrnDetail,
            viewOutboundNoteDetail,
            enableCanUserApproveFilterAtStart,
            enableCreateByFilterAtStart);
    }

    @Override
    public boolean canViewApplicationTypeDetail(ApplicationType applicationType) {
        if (applicationType == null) {
            return false;
        }

        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        switch (applicationType) {
            case PROPOSAL:
                return permService.hasPermission(primaryRole, PermissionKey.PERM_APP_PROPOSAL_DETAIL_VIEW);
            case RECORD:
                return permService.hasPermission(primaryRole, PermissionKey.PERM_APP_RECORD_DETAIL_VIEW);
            case SOFT_GRN:
                return permService.hasPermission(primaryRole, PermissionKey.PERM_APP_SOFT_GRN_DETAIL_VIEW);
            case QC:
                return permService.hasPermission(primaryRole, PermissionKey.PERM_APP_QC_DETAIL_VIEW);
            case RO:
                return permService.hasPermission(primaryRole, PermissionKey.PERM_APP_REPLACEMENT_ORDER_DETAIL_VIEW);
            case HARD_GRN:
                return permService.hasPermission(primaryRole, PermissionKey.PERM_APP_HARD_GRN_DETAIL_VIEW);
            case OUTBOUND_NOTE:
                return permService.hasPermission(primaryRole, PermissionKey.PERM_APP_OUTBOUND_NOTE_DETAIL_VIEW);
            default:
                return false;
        }
    }

    @Override
    public boolean canApproveApplicationTypeAtStep(ApplicationType applicationType, Integer stepNo) {
        if (applicationType == null || stepNo == null) {
            return false;
        }

        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        switch (applicationType) {
            case PROPOSAL:
                return switch (stepNo) {
                    case 1 -> permService.hasPermission(primaryRole, PermissionKey.PERM_APP_PROPOSAL_REVIEW_STEP_1);
                    case 2 -> permService.hasPermission(primaryRole, PermissionKey.PERM_APP_PROPOSAL_REVIEW_STEP_2);
                    default -> false;
                };
            case RECORD:
                return stepNo == 1
                        && permService.hasPermission(primaryRole, PermissionKey.PERM_APP_RECORD_REVIEW_STEP_1);
            case SOFT_GRN:
                return stepNo == 1
                        && permService.hasPermission(primaryRole, PermissionKey.PERM_APP_SOFT_GRN_REVIEW_STEP_1);
            case QC:
                return stepNo == 1
                        && permService.hasPermission(primaryRole, PermissionKey.PERM_APP_QC_REVIEW_STEP_1);
            case RO:
                return stepNo == 1
                        && permService.hasPermission(primaryRole, PermissionKey.PERM_APP_REPLACEMENT_ORDER_REVIEW_STEP_1);
            case HARD_GRN:
                return stepNo == 1
                        && permService.hasPermission(primaryRole, PermissionKey.PERM_APP_HARD_GRN_REVIEW_STEP_1);
            case OUTBOUND_NOTE:
                return stepNo == 1
                        && permService.hasPermission(primaryRole, PermissionKey.PERM_APP_OUTBOUND_NOTE_REVIEW_STEP_1);
            default:
                return false;
        }
    }
}
