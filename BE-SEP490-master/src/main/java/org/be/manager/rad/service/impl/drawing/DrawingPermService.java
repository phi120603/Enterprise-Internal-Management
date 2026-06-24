package org.be.manager.rad.service.impl.drawing;

import lombok.RequiredArgsConstructor;
import org.be.manager.entity.DepartmentUserRole;
import org.be.manager.enums.PermissionKey;
import org.be.manager.perm.service.impl.PermService;
import org.be.manager.rad.dto.response.drawing.DrawingDetailPerms;
import org.be.manager.rad.dto.response.drawing.DrawingTablePerms;
import org.be.manager.rad.service.interfaces.drawing.IDrawingPermService;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class DrawingPermService implements IDrawingPermService {

    private final PermService permService;

    @Override
    public void checkDrawingListView() {
        permService.requireCurrentUserPermission(PermissionKey.PERM_RD_COLLECTION_LIST_VIEW);
    }

    @Override
    public DrawingTablePerms buildDrawingTablePerms() {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        return new DrawingTablePerms(
            permService.hasPermission(primaryRole, PermissionKey.PERM_RD_COLLECTION_DETAIL_VIEW),
            permService.hasPermission(primaryRole, PermissionKey.PERM_RD_COLLECTION_CREATE)
        );
    }

    @Override
    public void checkDrawingDetailView(UUID id) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_RD_COLLECTION_DETAIL_VIEW);
    }

    @Override
    public DrawingDetailPerms buildDrawingDetailPerms(UUID id) {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        return new DrawingDetailPerms(
            permService.hasPermission(primaryRole, PermissionKey.PERM_RD_COLLECTION_UPDATE),
            permService.hasPermission(primaryRole, PermissionKey.PERM_RD_COLLECTION_CREATE),
            permService.hasPermission(primaryRole, PermissionKey.PERM_RD_DRAFT_DETAIL_VIEW),
            permService.hasPermission(primaryRole, PermissionKey.PERM_RD_DRAFT_CREATE)
        );
    }

    @Override
    public void checkDrawingCreate() {
        permService.requireCurrentUserPermission(PermissionKey.PERM_RD_COLLECTION_CREATE);
    }

    @Override
    public void checkDrawingUpdate(UUID id) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_RD_COLLECTION_UPDATE);
    }
}
