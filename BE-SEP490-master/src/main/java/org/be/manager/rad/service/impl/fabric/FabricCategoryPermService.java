package org.be.manager.rad.service.impl.fabric;

import lombok.RequiredArgsConstructor;
import org.be.manager.entity.DepartmentUserRole;
import org.be.manager.enums.PermissionKey;
import org.be.manager.perm.service.impl.PermService;
import org.be.manager.rad.dto.response.fabric.FabricCategoryDetailPerms;
import org.be.manager.rad.dto.response.fabric.FabricCategoryTablePerms;
import org.be.manager.rad.service.interfaces.fabric.IFabricCategoryPermService;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class FabricCategoryPermService implements IFabricCategoryPermService {

    private final PermService permService;

    @Override
    public void checkFabricListView() {
        permService.requireCurrentUserPermission(PermissionKey.PERM_FABRIC_LIST_VIEW);
    }

    @Override
    public FabricCategoryTablePerms buildFabricTablePerms() {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        return new FabricCategoryTablePerms(
            permService.hasPermission(primaryRole, PermissionKey.PERM_FABRIC_DETAIL_VIEW),
            permService.hasPermission(primaryRole, PermissionKey.PERM_FABRIC_CREATE)
        );
    }

    @Override
    public void checkFabricDetailView(UUID id) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_FABRIC_DETAIL_VIEW);
    }

    @Override
    public FabricCategoryDetailPerms buildFabricDetailPerms(UUID id) {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        return new FabricCategoryDetailPerms(
            permService.hasPermission(primaryRole, PermissionKey.PERM_FABRIC_UPDATE),
            permService.hasPermission(primaryRole, PermissionKey.PERM_RD_SKETCH_DETAIL_VIEW)
        );
    }

    @Override
    public void checkFabricCreate() {
        permService.requireCurrentUserPermission(PermissionKey.PERM_FABRIC_CREATE);
    }

    @Override
    public void checkFabricUpdate(UUID id) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_FABRIC_UPDATE);
    }
}
