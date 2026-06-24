package org.be.manager.application.service.impl.softgrn;

import lombok.RequiredArgsConstructor;
import org.be.manager.application.dto.response.softgrn.SoftGrnDetailPerms;
import org.be.manager.application.dto.response.softgrn.SoftGrnTablePerms;
import org.be.manager.application.service.interfaces.softgrn.ISoftGrnPermService;
import org.be.manager.entity.DepartmentUserRole;
import org.be.manager.enums.ApplicationStatus;
import org.be.manager.enums.PermissionKey;
import org.be.manager.perm.service.impl.PermService;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class SoftGrnPermService implements ISoftGrnPermService {

    private final PermService permService;

    @Override
    public void checkListAll() {
        permService.requireCurrentUserPermission(PermissionKey.PERM_APP_SOFT_GRN_LIST_VIEW);
    }

    @Override
    public void checkGetById(UUID id) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_APP_SOFT_GRN_DETAIL_VIEW);
    }

    @Override
    public void checkViewByApplicationId(UUID id) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_APP_SOFT_GRN_DETAIL_VIEW);
    }

    @Override
    public void checkCreate() {
        permService.requireCurrentUserPermission(PermissionKey.PERM_APP_SOFT_GRN_CREATE);
    }

    @Override
    public void checkUpdate(UUID id) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_APP_SOFT_GRN_UPDATE);
    }

    @Override
    public SoftGrnTablePerms buildSoftGrnTablePerms() {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        boolean canViewDetail = permService.hasPermission(primaryRole, PermissionKey.PERM_APP_SOFT_GRN_DETAIL_VIEW);
        boolean canCreate = permService.hasPermission(primaryRole, PermissionKey.PERM_APP_SOFT_GRN_CREATE);
        boolean hasReviewPermission = permService.hasPermission(primaryRole, PermissionKey.PERM_APP_SOFT_GRN_REVIEW_STEP_1);
        boolean enableCanUserApproveFilterAtStart = hasReviewPermission;
        boolean enableCreateByFilterAtStart = !hasReviewPermission;
        return new SoftGrnTablePerms(
            canViewDetail,
            canCreate,
            enableCanUserApproveFilterAtStart,
            enableCreateByFilterAtStart);
    }

    @Override
    public SoftGrnDetailPerms buildSoftGrnDetailPerms(int currentStep, ApplicationStatus applicationStatus) {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        boolean canReview = switch (currentStep) {
            case 1 -> permService.hasPermission(primaryRole, PermissionKey.PERM_APP_SOFT_GRN_REVIEW_STEP_1);
            default -> false;
        };
        boolean canUpdate = applicationStatus == ApplicationStatus.REJECTED
                && permService.hasPermission(primaryRole, PermissionKey.PERM_APP_SOFT_GRN_UPDATE);
        return new SoftGrnDetailPerms(canReview, canUpdate);
    }
}
