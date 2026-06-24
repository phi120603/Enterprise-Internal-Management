package org.be.manager.application.service.impl.replacementorder;

import lombok.RequiredArgsConstructor;
import org.be.manager.application.dto.response.replacementorder.ReplacementOrderDetailPerms;
import org.be.manager.application.dto.response.replacementorder.ReplacementOrderTablePerms;
import org.be.manager.application.service.interfaces.replacementorder.IReplacementOrderPermService;
import org.be.manager.entity.DepartmentUserRole;
import org.be.manager.enums.ApplicationStatus;
import org.be.manager.enums.PermissionKey;
import org.be.manager.perm.service.impl.PermService;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ReplacementOrderPermService implements IReplacementOrderPermService {

    private final PermService permService;

    @Override
    public void checkListAll() {
        permService.requireCurrentUserPermission(PermissionKey.PERM_APP_REPLACEMENT_ORDER_LIST_VIEW);
    }

    @Override
    public void checkGetById(UUID id) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_APP_REPLACEMENT_ORDER_DETAIL_VIEW);
    }

    @Override
    public void checkViewByApplicationId(UUID appId) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_APP_REPLACEMENT_ORDER_DETAIL_VIEW);
    }

    @Override
    public void checkCreate() {
        permService.requireCurrentUserPermission(PermissionKey.PERM_APP_REPLACEMENT_ORDER_CREATE);
    }

    @Override
    public void checkUpdate(UUID id) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_APP_REPLACEMENT_ORDER_UPDATE);
    }

    @Override
    public void checkApprove(UUID id) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_APP_REPLACEMENT_ORDER_REVIEW_STEP_1);
    }

    @Override
    public void checkReject(UUID id) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_APP_REPLACEMENT_ORDER_REVIEW_STEP_1);
    }

    @Override
    public ReplacementOrderTablePerms buildReplacementOrderTablePerms() {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        boolean canViewDetail = permService.hasPermission(primaryRole, PermissionKey.PERM_APP_REPLACEMENT_ORDER_DETAIL_VIEW);
        boolean canCreate = permService.hasPermission(primaryRole, PermissionKey.PERM_APP_REPLACEMENT_ORDER_CREATE);
        boolean hasReviewPermission = permService.hasPermission(primaryRole, PermissionKey.PERM_APP_REPLACEMENT_ORDER_REVIEW_STEP_1);
        boolean enableCanUserApproveFilterAtStart = hasReviewPermission;
        boolean enableCreateByFilterAtStart = !hasReviewPermission;
        return new ReplacementOrderTablePerms(
            canViewDetail,
            canCreate,
            enableCanUserApproveFilterAtStart,
            enableCreateByFilterAtStart);
    }

    @Override
    public ReplacementOrderDetailPerms buildReplacementOrderDetailPerms(int currentStep, ApplicationStatus applicationStatus) {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        boolean canReview = switch (currentStep) {
            case 1 -> permService.hasPermission(primaryRole, PermissionKey.PERM_APP_REPLACEMENT_ORDER_REVIEW_STEP_1);
            default -> false;
        };
        boolean canUpdate = applicationStatus == ApplicationStatus.REJECTED
                && permService.hasPermission(primaryRole, PermissionKey.PERM_APP_REPLACEMENT_ORDER_UPDATE);
        return new ReplacementOrderDetailPerms(canReview, canUpdate);
    }
}
