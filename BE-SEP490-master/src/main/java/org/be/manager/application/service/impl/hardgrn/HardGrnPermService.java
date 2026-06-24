package org.be.manager.application.service.impl.hardgrn;

import lombok.RequiredArgsConstructor;
import org.be.manager.application.dto.response.hardgrn.HardGrnDetailPerms;
import org.be.manager.application.dto.response.hardgrn.HardGrnTablePerms;
import org.be.manager.application.service.interfaces.hardgrn.IHardGrnPermService;
import org.be.manager.entity.DepartmentUserRole;
import org.be.manager.enums.ApplicationStatus;
import org.be.manager.enums.PermissionKey;
import org.be.manager.perm.service.impl.PermService;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class HardGrnPermService implements IHardGrnPermService {

    private final PermService permService;

    @Override
    public void checkListAll() {
        permService.requireCurrentUserPermission(PermissionKey.PERM_APP_HARD_GRN_LIST_VIEW);
    }

    @Override
    public void checkGetById(UUID id) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_APP_HARD_GRN_DETAIL_VIEW);
    }

    @Override
    public void checkViewByApplicationId(UUID appId) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_APP_HARD_GRN_DETAIL_VIEW);
    }

    @Override
    public void checkCreate() {
        permService.requireCurrentUserPermission(PermissionKey.PERM_APP_HARD_GRN_CREATE);
    }

    @Override
    public void checkUpdate(UUID id) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_APP_HARD_GRN_UPDATE);
    }

    @Override
    public void checkApprove(UUID id) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_APP_HARD_GRN_REVIEW_STEP_1);
    }

    @Override
    public void checkReject(UUID id) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_APP_HARD_GRN_REVIEW_STEP_1);
    }

    @Override
    public HardGrnTablePerms buildHardGrnTablePerms() {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        boolean canViewDetail = permService.hasPermission(primaryRole, PermissionKey.PERM_APP_HARD_GRN_DETAIL_VIEW);
        boolean canCreate = permService.hasPermission(primaryRole, PermissionKey.PERM_APP_HARD_GRN_CREATE);
        boolean hasReviewPermission = permService.hasPermission(primaryRole, PermissionKey.PERM_APP_HARD_GRN_REVIEW_STEP_1);
        boolean enableCanUserApproveFilterAtStart = hasReviewPermission;
        boolean enableCreateByFilterAtStart = !hasReviewPermission;
        return new HardGrnTablePerms(
            canViewDetail,
            canCreate,
            enableCanUserApproveFilterAtStart,
            enableCreateByFilterAtStart);
    }

    @Override
    public HardGrnDetailPerms buildHardGrnDetailPerms(int currentStep, ApplicationStatus applicationStatus) {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        boolean canReview = switch (currentStep) {
            case 1 -> permService.hasPermission(primaryRole, PermissionKey.PERM_APP_HARD_GRN_REVIEW_STEP_1);
            default -> false;
        };
        boolean canUpdate = applicationStatus == ApplicationStatus.REJECTED
                && permService.hasPermission(primaryRole, PermissionKey.PERM_APP_HARD_GRN_UPDATE);
        return new HardGrnDetailPerms(canReview, canUpdate);
    }
}
