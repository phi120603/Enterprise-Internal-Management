package org.be.manager.bod.service.impl.vendor;

import lombok.RequiredArgsConstructor;
import org.be.manager.bod.dto.response.vendor.VendorDetailPerms;
import org.be.manager.bod.dto.response.vendor.VendorTablePerms;
import org.be.manager.bod.service.interfaces.vendor.IVendorPermService;
import org.be.manager.entity.DepartmentUserRole;
import org.be.manager.enums.PermissionKey;
import org.be.manager.perm.service.impl.PermService;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class VendorPermService implements IVendorPermService {

    private final PermService permService;

    @Override
    public void checkList() {
        permService.requireCurrentUserPermission(PermissionKey.PERM_SYSTEM_VENDOR_LIST_VIEW);
    }

    @Override
    public void checkGetById(UUID id) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_SYSTEM_VENDOR_DETAIL_VIEW);
    }

    @Override
    public void checkCreate() {
        permService.requireCurrentUserPermission(PermissionKey.PERM_SYSTEM_VENDOR_CREATE);
    }

    @Override
    public void checkUpdate(UUID id) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_SYSTEM_VENDOR_UPDATE);
    }

    @Override
    public VendorTablePerms buildTablePerms() {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        boolean canViewDetail = permService.hasPermission(primaryRole, PermissionKey.PERM_SYSTEM_VENDOR_DETAIL_VIEW);
        boolean canCreate = permService.hasPermission(primaryRole, PermissionKey.PERM_SYSTEM_VENDOR_CREATE);
        return new VendorTablePerms(canViewDetail, canCreate);
    }

    @Override
    public VendorDetailPerms buildDetailPerms() {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        boolean canUpdate = permService.hasPermission(primaryRole, PermissionKey.PERM_SYSTEM_VENDOR_UPDATE);
        boolean canViewItemDetail = permService.hasPermission(primaryRole, PermissionKey.PERM_INVENTORY_ITEM_DETAIL_VIEW);
        boolean canViewRecordDetail = permService.hasPermission(primaryRole, PermissionKey.PERM_APP_RECORD_DETAIL_VIEW);
        return new VendorDetailPerms(canUpdate, canViewItemDetail, canViewRecordDetail);
    }

    @Override
    public boolean isPermittedToUpdateStatus() {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        return permService.hasPermission(primaryRole, PermissionKey.PERM_SYSTEM_VENDOR_UPDATE_STATUS);
    }
}
