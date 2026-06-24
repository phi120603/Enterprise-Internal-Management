package org.be.manager.perm.service.impl;

import lombok.RequiredArgsConstructor;
import org.be.manager.entity.DepartmentUserRole;
import org.be.manager.entity.Permission;
import org.be.manager.enums.PermissionKey;
import org.be.manager.perm.dto.response.perm.PermTablePerms;
import org.be.manager.perm.repository.PermRepository;
import org.be.manager.perm.service.interfaces.IPermManagementPermService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class PermManagementPermService implements IPermManagementPermService {

    @Autowired
    private PermRepository permRepository;

    private final PermService permService;

    @Override
    @Transactional(readOnly = true)
    public PermTablePerms buildPermTablePerms() {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();

        return new PermTablePerms(
            permService.hasPermission(primaryRole, PermissionKey.PERM_SYSTEM_PERMISSION_VIEW),
            permService.hasPermission(primaryRole, PermissionKey.PERM_SYSTEM_PERMISSION_UPDATE),
            permService.hasPermission(primaryRole, PermissionKey.PERM_SYSTEM_PERMISSION_ADMIN_VIEW),
            permService.hasPermission(primaryRole, PermissionKey.PERM_SYSTEM_PERMISSION_ADMIN_UPDATE)
        );
    }

    @Override
    @Transactional(readOnly = true)
    public void checkPermListView() {
        permService.requireCurrentUserPermission(PermissionKey.PERM_SYSTEM_PERMISSION_LIST_VIEW);
    }

    @Override
    @Transactional(readOnly = true)
    public void checkPermDetailAccess(UUID permId) {
        Permission permission = permRepository.findById(permId)
                .orElseThrow(() -> new IllegalArgumentException("Permission not found: " + permId));
        PermissionKey key = PermService.selectAdminScopedKey(
            permission.getAdminPermission(),
            PermissionKey.PERM_SYSTEM_PERMISSION_ADMIN_VIEW,
            PermissionKey.PERM_SYSTEM_PERMISSION_VIEW
        );
        permService.requireCurrentUserPermission(key);
    }

    @Override
    @Transactional(readOnly = true)
    public void checkPermUpdateAccess(UUID permId) {
        Permission permission = permRepository.findById(permId)
                .orElseThrow(() -> new IllegalArgumentException("Permission not found: " + permId));
        PermissionKey key = PermService.selectAdminScopedKey(
            permission.getAdminPermission(),
            PermissionKey.PERM_SYSTEM_PERMISSION_ADMIN_UPDATE,
            PermissionKey.PERM_SYSTEM_PERMISSION_UPDATE
        );
        permService.requireCurrentUserPermission(key);
    }
}
