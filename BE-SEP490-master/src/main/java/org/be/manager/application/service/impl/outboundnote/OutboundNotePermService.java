package org.be.manager.application.service.impl.outboundnote;

import lombok.RequiredArgsConstructor;
import org.be.manager.application.dto.response.outboundnote.OutboundNoteDetailPerms;
import org.be.manager.application.dto.response.outboundnote.OutboundNoteTablePerms;
import org.be.manager.application.service.interfaces.outboundnote.IOutboundNotePermService;
import org.be.manager.entity.DepartmentUserRole;
import org.be.manager.enums.ApplicationStatus;
import org.be.manager.enums.PermissionKey;
import org.be.manager.perm.service.impl.PermService;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class OutboundNotePermService implements IOutboundNotePermService {

    private final PermService permService;

    @Override
    public void checkListAll() {
        permService.requireCurrentUserPermission(PermissionKey.PERM_APP_OUTBOUND_NOTE_LIST_VIEW);
    }

    @Override
    public void checkGetById(UUID id) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_APP_OUTBOUND_NOTE_DETAIL_VIEW);
    }

    @Override
    public void checkViewByApplicationId(UUID appId) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_APP_OUTBOUND_NOTE_DETAIL_VIEW);
    }

    @Override
    public void checkCreate() {
        permService.requireCurrentUserPermission(PermissionKey.PERM_APP_OUTBOUND_NOTE_CREATE);
    }

    @Override
    public void checkUpdate(UUID id) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_APP_OUTBOUND_NOTE_UPDATE);
    }

    @Override
    public void checkApprove(UUID id) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_APP_OUTBOUND_NOTE_REVIEW_STEP_1);
    }

    @Override
    public void checkReject(UUID id) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_APP_OUTBOUND_NOTE_REVIEW_STEP_1);
    }

    @Override
    public OutboundNoteTablePerms buildOutboundNoteTablePerms() {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        boolean canViewDetail = permService.hasPermission(primaryRole, PermissionKey.PERM_APP_OUTBOUND_NOTE_DETAIL_VIEW);
        boolean canCreate = permService.hasPermission(primaryRole, PermissionKey.PERM_APP_OUTBOUND_NOTE_CREATE);
        boolean hasReviewPermission = permService.hasPermission(primaryRole, PermissionKey.PERM_APP_OUTBOUND_NOTE_REVIEW_STEP_1);
        boolean enableCanUserApproveFilterAtStart = hasReviewPermission;
        boolean enableCreateByFilterAtStart = !hasReviewPermission;
        return new OutboundNoteTablePerms(
            canViewDetail,
            canCreate,
            enableCanUserApproveFilterAtStart,
            enableCreateByFilterAtStart);
    }

    @Override
    public OutboundNoteDetailPerms buildOutboundNoteDetailPerms(int currentStep, ApplicationStatus applicationStatus) {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        boolean canReview = switch (currentStep) {
            case 1 -> permService.hasPermission(primaryRole, PermissionKey.PERM_APP_OUTBOUND_NOTE_REVIEW_STEP_1);
            default -> false;
        };
        boolean canUpdate = applicationStatus == ApplicationStatus.REJECTED
                && permService.hasPermission(primaryRole, PermissionKey.PERM_APP_OUTBOUND_NOTE_UPDATE);
        return new OutboundNoteDetailPerms(canReview, canUpdate);
    }
}
