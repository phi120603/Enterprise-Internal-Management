package org.be.manager.inventory.service.impl.warehouse;

import lombok.RequiredArgsConstructor;
import org.be.manager.entity.DepartmentUserRole;
import org.be.manager.enums.PermissionKey;
import org.be.manager.inventory.dto.response.warehouse.WarehouseDetailPerms;
import org.be.manager.inventory.dto.response.warehouse.WarehouseTablePerms;
import org.be.manager.inventory.service.interfaces.warehouse.IWarehousePermService;
import org.be.manager.perm.service.impl.PermService;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class WarehousePermService implements IWarehousePermService {

    private final PermService permService;

    @Override
    public void checkListAll() {
        permService.requireCurrentUserPermission(PermissionKey.PERM_INVENTORY_WAREHOUSE_LIST_VIEW);
    }

    @Override
    public void checkGetById(UUID id) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_INVENTORY_WAREHOUSE_DETAIL_VIEW);
    }

    @Override
    public void checkCreate() {
        permService.requireCurrentUserPermission(PermissionKey.PERM_INVENTORY_WAREHOUSE_CREATE);
    }

    @Override
    public void checkUpdate(UUID id) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_INVENTORY_WAREHOUSE_UPDATE);
    }

    @Override
    public WarehouseTablePerms buildWarehouseTablePerms() {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        return new WarehouseTablePerms(
                permService.hasPermission(primaryRole, PermissionKey.PERM_INVENTORY_WAREHOUSE_DETAIL_VIEW),
                permService.hasPermission(primaryRole, PermissionKey.PERM_INVENTORY_WAREHOUSE_CREATE)
        );
    }

    @Override
    public WarehouseDetailPerms buildWarehouseDetailPerms(UUID id) {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        return new WarehouseDetailPerms(
                permService.hasPermission(primaryRole, PermissionKey.PERM_INVENTORY_WAREHOUSE_UPDATE),
                permService.hasPermission(primaryRole, PermissionKey.PERM_INVENTORY_ITEM_DETAIL_VIEW)
        );
    }
}
