package org.be.manager.rad.service.impl.draft;

import lombok.RequiredArgsConstructor;
import org.be.manager.entity.DepartmentUserRole;
import org.be.manager.enums.DraftStatus;
import org.be.manager.enums.PermissionKey;
import org.be.manager.perm.service.impl.PermService;
import org.be.manager.rad.dto.response.draft.DraftDetailPerms;
import org.be.manager.rad.dto.response.draft.DraftTablePerms;
import org.be.manager.rad.repository.DraftRepository;
import org.be.manager.rad.service.interfaces.draft.IDraftPermService;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class DraftPermService implements IDraftPermService {

    private final DraftRepository draftRepository;
    private final PermService permService;

    @Override
    public void checkDraftListView() {
        permService.requireCurrentUserPermission(PermissionKey.PERM_RD_DRAFT_LIST_VIEW);
    }

    @Override
    public DraftTablePerms buildDraftTablePerms() {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        return new DraftTablePerms(
            permService.hasPermission(primaryRole, PermissionKey.PERM_RD_DRAFT_DETAIL_VIEW),
            permService.hasPermission(primaryRole, PermissionKey.PERM_RD_DRAFT_CREATE)
        );
    }

    @Override
    public void checkDraftDetailView(UUID id) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_RD_DRAFT_DETAIL_VIEW);
    }

    @Override
    public DraftDetailPerms buildDraftDetailPerms(UUID id) {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();

        return new DraftDetailPerms(
                canUpdateDraft(id, primaryRole),
                permService.hasPermission(primaryRole, PermissionKey.PERM_RD_DRAFT_CREATE),
                permService.hasPermission(primaryRole, PermissionKey.PERM_RD_SKETCH_DETAIL_VIEW),
                canCreateTechnicalSketch(id, primaryRole)
        );
    }

    private boolean canCreateTechnicalSketch(UUID id, DepartmentUserRole primaryRole) {
        if (!permService.hasPermission(primaryRole, PermissionKey.PERM_RD_SKETCH_CREATE)) {
            return false;
        }

        return draftRepository.findById(id)
                .map(draft -> draft.getDraftStatus() == DraftStatus.APPROVED)
                .orElse(false);
    }

    private boolean canUpdateDraft(UUID id, DepartmentUserRole primaryRole) {
        if (!permService.hasPermission(primaryRole, PermissionKey.PERM_RD_DRAFT_UPDATE)) {
            return false;
        }

        return draftRepository.findById(id)
                .map(draft -> draft.getDraftStatus() == DraftStatus.EDITING
                        || draft.getDraftStatus() == DraftStatus.REJECTED_BY_HOD)
                .orElse(false);
    }

    @Override
    public void checkDraftCreate() {
        permService.requireCurrentUserPermission(PermissionKey.PERM_RD_DRAFT_CREATE);
    }

    @Override
    public void checkDraftUpdate(UUID id) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_RD_DRAFT_UPDATE);
    }
}
