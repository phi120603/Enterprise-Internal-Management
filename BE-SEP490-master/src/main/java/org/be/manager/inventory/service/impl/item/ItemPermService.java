package org.be.manager.inventory.service.impl.item;

import lombok.RequiredArgsConstructor;
import org.be.manager.entity.DepartmentUserRole;
import org.be.manager.enums.PermissionKey;
import org.be.manager.inventory.dto.response.item.ItemDetailPerms;
import org.be.manager.inventory.dto.response.item.ItemTablePerms;
import org.be.manager.inventory.service.interfaces.item.IItemPermService;
import org.be.manager.perm.service.impl.PermService;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ItemPermService implements IItemPermService {

    private final PermService permService;

    @Override
    public void checkList() {
        permService.requireCurrentUserPermission(PermissionKey.PERM_INVENTORY_ITEM_LIST_VIEW);
    }

    @Override
    public void checkGetDetail(UUID id) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_INVENTORY_ITEM_DETAIL_VIEW);
    }

    @Override
    public void checkUpdateBasicInfo(UUID id) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_INVENTORY_ITEM_UPDATE);
    }

    @Override
    public ItemTablePerms buildItemTablePerms() {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        return new ItemTablePerms(
                permService.hasPermission(primaryRole, PermissionKey.PERM_INVENTORY_ITEM_DETAIL_VIEW)
        );
    }

    @Override
    public ItemDetailPerms buildItemDetailPerms(UUID id) {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        return new ItemDetailPerms(
                permService.hasPermission(primaryRole, PermissionKey.PERM_INVENTORY_ITEM_UPDATE),
                permService.hasPermission(primaryRole, PermissionKey.PERM_SYSTEM_VENDOR_DETAIL_VIEW),
                permService.hasPermission(primaryRole, PermissionKey.PERM_APP_OUTBOUND_NOTE_DETAIL_VIEW)
        );
    }
}
