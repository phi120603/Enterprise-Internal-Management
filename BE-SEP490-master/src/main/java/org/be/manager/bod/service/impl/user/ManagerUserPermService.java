package org.be.manager.bod.service.impl.user;

import lombok.RequiredArgsConstructor;
import org.be.manager.bod.dto.response.user.UserDetailPerms;
import org.be.manager.bod.dto.response.user.UserTablePerms;
import org.be.manager.bod.service.interfaces.user.IManagerUserPermService;
import org.be.manager.entity.DepartmentUserRole;
import org.be.manager.enums.PermissionKey;
import org.be.manager.perm.service.impl.PermService;
import org.be.manager.util.AuthenticationUtil;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ManagerUserPermService implements IManagerUserPermService {

    private final PermService permService;

    @Override
    public void checkList() {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        boolean canViewAll = permService.hasPermission(primaryRole, PermissionKey.PERM_SYSTEM_USER_LIST_VIEW);
        boolean canViewOwnOnly = permService.hasPermission(primaryRole, PermissionKey.PERM_SYSTEM_USER_LIST_VIEW_ONLY_OWN_EMPLOYEE_VIEW);
        if (!canViewAll && !canViewOwnOnly) {
            permService.requireCurrentUserPermission(PermissionKey.PERM_SYSTEM_USER_LIST_VIEW);
        }
    }

    @Override
    public void checkGetById(UUID id) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_SYSTEM_USER_DETAIL_VIEW);
    }

    @Override
    public void checkCreateManagerAccount() {
        permService.requireCurrentUserPermission(PermissionKey.PERM_SYSTEM_USER_CREATE);
    }

    @Override
    public void checkCreateStaffAccountByManager() {
        permService.requireCurrentUserPermission(PermissionKey.PERM_SYSTEM_USER_CREATE);
    }

    @Override
    public void checkUpdateUserDetail(UUID id) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_SYSTEM_USER_UPDATE);
    }

    @Override
    public void checkTransferUserDepartment(UUID id) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_SYSTEM_USER_UPDATE);
    }

    @Override
    public UserTablePerms buildListPerms() {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        boolean canViewDetail = permService.hasPermission(primaryRole, PermissionKey.PERM_SYSTEM_USER_DETAIL_VIEW);
        boolean canCreate = permService.hasPermission(primaryRole, PermissionKey.PERM_SYSTEM_USER_CREATE);
        return new UserTablePerms(canViewDetail, canCreate);
    }

    @Override
    public UserDetailPerms buildDetailPerms(UUID targetUserId) {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        boolean canUpdate = permService.hasPermission(primaryRole, PermissionKey.PERM_SYSTEM_USER_UPDATE);
        boolean isSelf = targetUserId != null && targetUserId.equals(AuthenticationUtil.getCurrentUserId());
        return new UserDetailPerms(canUpdate && !isSelf);
    }

    @Override
    public boolean isOnlyOwnEmployeeView() {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        return permService.hasPermission(primaryRole, PermissionKey.PERM_SYSTEM_USER_LIST_VIEW_ONLY_OWN_EMPLOYEE_VIEW);
    }

    @Override
    public boolean canViewAllAdmin() {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        return permService.hasPermission(primaryRole, PermissionKey.PERM_SYSTEM_USER_LIST_VIEW_ALL_ADMIN);
    }

    @Override
    public UUID getOwnDepartmentIdForFilter() {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        if (primaryRole == null || primaryRole.getDepartment() == null) {
            return null;
        }
        return primaryRole.getDepartment().getId();
    }

    @Override
    public boolean isCreateScopeOwnDeptOnly() {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        return permService.hasPermission(primaryRole, PermissionKey.PERM_SYSTEM_USER_WRITE_SCOPE_OWN_DEPT_ONLY);
    }

    @Override
    public boolean isCreateAllowBodDept() {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        return permService.hasPermission(primaryRole, PermissionKey.PERM_SYSTEM_USER_WRITE_ALLOW_BOD_DEPT);
    }

    @Override
    public boolean isCreateAllowAdminRole() {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        return permService.hasPermission(primaryRole, PermissionKey.PERM_SYSTEM_USER_WRITE_ALLOW_ADMIN_ROLE);
    }

    @Override
    public boolean isPermittedToUpdateStatus() {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        return permService.hasPermission(primaryRole, PermissionKey.PERM_SYSTEM_USER_UPDATE_STATUS);
    }

    @Override
    public boolean isOwnAccount(UUID targetUserId) {
        return targetUserId != null && targetUserId.equals(AuthenticationUtil.getCurrentUserId());
    }
}