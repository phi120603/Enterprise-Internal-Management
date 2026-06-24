package org.be.manager.application.service.impl.record;

import lombok.RequiredArgsConstructor;
import org.be.manager.application.dto.response.record.RecordDetailPerms;
import org.be.manager.application.dto.response.record.RecordTablePerms;
import org.be.manager.application.service.interfaces.record.IRecordPermService;
import org.be.manager.entity.DepartmentUserRole;
import org.be.manager.enums.PermissionKey;
import org.be.manager.perm.service.impl.PermService;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class RecordPermService implements IRecordPermService {

    private final PermService permService;

    @Override
    public void checkList() {
        permService.requireCurrentUserPermission(PermissionKey.PERM_APP_RECORD_LIST_VIEW);
    }

    @Override
    public void checkGetById(UUID id) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_APP_RECORD_DETAIL_VIEW);
    }

    @Override
    public void checkViewByApplicationId(UUID appId) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_APP_RECORD_DETAIL_VIEW);
    }

    @Override
    public void checkCreate() {
        permService.requireCurrentUserPermission(PermissionKey.PERM_APP_RECORD_CREATE);
    }

    @Override
    public void checkApprove(UUID id) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_APP_RECORD_REVIEW_STEP_1);
    }

    @Override
    public void checkReject(UUID id) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_APP_RECORD_REVIEW_STEP_1);
    }

    @Override
    public RecordTablePerms buildRecordTablePerms() {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        boolean canViewDetail = permService.hasPermission(primaryRole, PermissionKey.PERM_APP_RECORD_DETAIL_VIEW);
        boolean canCreate = permService.hasPermission(primaryRole, PermissionKey.PERM_APP_RECORD_CREATE);
        boolean hasReviewPermission = permService.hasPermission(primaryRole, PermissionKey.PERM_APP_RECORD_REVIEW_STEP_1);
        boolean enableCanUserApproveFilterAtStart = hasReviewPermission;
        boolean enableCreateByFilterAtStart = !hasReviewPermission;
        return new RecordTablePerms(
            canViewDetail,
            canCreate,
            enableCanUserApproveFilterAtStart,
            enableCreateByFilterAtStart);
    }

    @Override
    public RecordDetailPerms buildRecordDetailPerms(int currentStep) {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        boolean canReview = switch (currentStep) {
            case 1 -> permService.hasPermission(primaryRole, PermissionKey.PERM_APP_RECORD_REVIEW_STEP_1);
            default -> false;
        };

        return new RecordDetailPerms(canReview);
    }
}
