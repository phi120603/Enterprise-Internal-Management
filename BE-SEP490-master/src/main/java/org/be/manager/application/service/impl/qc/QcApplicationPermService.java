package org.be.manager.application.service.impl.qc;

import lombok.RequiredArgsConstructor;
import org.be.manager.application.dto.response.qc.QcDetailPerms;
import org.be.manager.application.dto.response.qc.QcTablePerms;
import org.be.manager.application.service.interfaces.qc.IQcApplicationApiPermService;
import org.be.manager.entity.DepartmentUserRole;
import org.be.manager.enums.ApplicationStatus;
import org.be.manager.enums.PermissionKey;
import org.be.manager.perm.service.impl.PermService;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class QcApplicationPermService implements IQcApplicationApiPermService {

    private final PermService permService;

    @Override
    public void checkList() {
        permService.requireCurrentUserPermission(PermissionKey.PERM_APP_QC_LIST_VIEW);
    }

    @Override
    public void checkCreateLegacy() {
        permService.requireCurrentUserPermission(PermissionKey.PERM_APP_QC_CREATE);
    }

    @Override
    public void checkCreateFromSoftGrn() {
        permService.requireCurrentUserPermission(PermissionKey.PERM_APP_QC_CREATE);
    }

    @Override
    public void checkGetDetail(UUID id) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_APP_QC_DETAIL_VIEW);
    }

    @Override
    public void checkViewByApplicationId(UUID appId) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_APP_QC_DETAIL_VIEW);
    }

    @Override
    public void checkUpdate(UUID id) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_APP_QC_UPDATE);
    }

    @Override
    public void checkApprove(UUID id) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_APP_QC_REVIEW_STEP_1);
    }

    @Override
    public void checkReject(UUID id) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_APP_QC_REVIEW_STEP_1);
    }

    @Override
    public QcTablePerms buildQcTablePerms() {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        boolean canViewDetail = permService.hasPermission(primaryRole, PermissionKey.PERM_APP_QC_DETAIL_VIEW);
        boolean canCreate = permService.hasPermission(primaryRole, PermissionKey.PERM_APP_QC_CREATE);
        boolean hasReviewPermission = permService.hasPermission(primaryRole, PermissionKey.PERM_APP_QC_REVIEW_STEP_1);
        boolean enableCanUserApproveFilterAtStart = hasReviewPermission;
        boolean enableCreateByFilterAtStart = !hasReviewPermission;
        return new QcTablePerms(
            canViewDetail,
            canCreate,
            enableCanUserApproveFilterAtStart,
            enableCreateByFilterAtStart);
    }

    @Override
    public QcDetailPerms buildQcDetailPerms(int currentStep, ApplicationStatus applicationStatus) {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        boolean canReview = switch (currentStep) {
            case 1 -> permService.hasPermission(primaryRole, PermissionKey.PERM_APP_QC_REVIEW_STEP_1);
            default -> false;
        };
        boolean canUpdate = applicationStatus == ApplicationStatus.REJECTED
                && permService.hasPermission(primaryRole, PermissionKey.PERM_APP_QC_UPDATE);
        return new QcDetailPerms(canReview, canUpdate);
    }
}
