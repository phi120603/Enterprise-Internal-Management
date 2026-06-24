package org.be.manager.security.service.impl.profile;

import lombok.RequiredArgsConstructor;
import org.be.manager.entity.DepartmentUserRole;
import org.be.manager.enums.PermissionKey;
import org.be.manager.perm.service.impl.PermService;
import org.be.manager.security.dto.response.profile.ProfilePerms;
import org.be.manager.security.service.interfaces.profile.IProfilePermService;
import org.be.manager.util.AuthenticationUtil;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ProfilePermService implements IProfilePermService {

    private final PermService permService;

    @Override
    public void checkGetUserProfileImageById(UUID id) {
        requireAuthenticatedUser();
    }

    @Override
    public void checkGetProfileByEmail(String email) {
        requireAuthenticatedUser();
    }

    @Override
    public void checkUpdateMyProfile(String email) {
        requireAuthenticatedUser();
    }

    @Override
    public void checkChangePassword(String email) {
        requireAuthenticatedUser();
    }

    @Override
    public ProfilePerms buildProfilePerms() {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        return new ProfilePerms(
                // Application group sidebar
                permService.hasPermission(primaryRole, PermissionKey.PERM_SIDEBAR_APP_APPLICATIONS),
                permService.hasPermission(primaryRole, PermissionKey.PERM_SIDEBAR_APP_PROPOSALS),
                permService.hasPermission(primaryRole, PermissionKey.PERM_SIDEBAR_APP_RECORDS),
                permService.hasPermission(primaryRole, PermissionKey.PERM_SIDEBAR_APP_SOFT_GRNS),
                permService.hasPermission(primaryRole, PermissionKey.PERM_SIDEBAR_APP_QCS),
                permService.hasPermission(primaryRole, PermissionKey.PERM_SIDEBAR_APP_REPLACEMENT_ORDERS),
                permService.hasPermission(primaryRole, PermissionKey.PERM_SIDEBAR_APP_HARD_GRNS),
                permService.hasPermission(primaryRole, PermissionKey.PERM_SIDEBAR_APP_OUTBOUND_NOTES),
                // Planning sidebar
                permService.hasPermission(primaryRole, PermissionKey.PERM_SIDEBAR_PLANNING),
                // System sidebar
                permService.hasPermission(primaryRole, PermissionKey.PERM_SIDEBAR_SYSTEM_ACCOUNTS),
                permService.hasPermission(primaryRole, PermissionKey.PERM_SIDEBAR_SYSTEM_DEPARTMENTS),
                permService.hasPermission(primaryRole, PermissionKey.PERM_SIDEBAR_SYSTEM_VENDORS),
                permService.hasPermission(primaryRole, PermissionKey.PERM_SIDEBAR_SYSTEM_PERMISSIONS),
                // RD sidebar
                permService.hasPermission(primaryRole, PermissionKey.PERM_SIDEBAR_RD_COLLECTIONS),
                permService.hasPermission(primaryRole, PermissionKey.PERM_SIDEBAR_RD_DRAFTS),
                permService.hasPermission(primaryRole, PermissionKey.PERM_SIDEBAR_RD_SKETCHES),
                permService.hasPermission(primaryRole, PermissionKey.PERM_SIDEBAR_RD_FABRICS),
                // Inventory sidebar
                permService.hasPermission(primaryRole, PermissionKey.PERM_SIDEBAR_INVENTORY_WAREHOUSES),
                permService.hasPermission(primaryRole, PermissionKey.PERM_SIDEBAR_INVENTORY_ITEMS),
                permService.hasPermission(primaryRole, PermissionKey.PERM_SIDEBAR_INVENTORY_FABRICS),
                // Dev sidebar
                permService.hasPermission(primaryRole, PermissionKey.PERM_SIDEBAR_DEV),
                // Home carousels
                permService.hasPermission(primaryRole, PermissionKey.PERM_HOME_DRAFT_CAROUSEL_DISPLAY),
                permService.hasPermission(primaryRole, PermissionKey.PERM_HOME_SKETCH_CAROUSEL_DISPLAY),
                permService.hasPermission(primaryRole, PermissionKey.PERM_HOME_ITEM_CAROUSEL_DISPLAY),
                permService.hasPermission(primaryRole, PermissionKey.PERM_HOME_PENDING_APPS_DISPLAY),
                permService.hasPermission(primaryRole, PermissionKey.PERM_HOME_LATEST_APPS_DISPLAY)
        );
    }

    private void requireAuthenticatedUser() {
        if (AuthenticationUtil.getCurrentUser() == null) {
            throw new AccessDeniedException("Unauthorized");
        }
    }
}