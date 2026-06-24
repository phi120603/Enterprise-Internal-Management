package org.be.manager.bod.service.impl.department;

import lombok.RequiredArgsConstructor;
import org.be.manager.bod.dto.response.department.DepartmentDetailPerms;
import org.be.manager.bod.dto.response.department.DepartmentTablePerms;
import org.be.manager.bod.service.interfaces.department.IDepartmentPermService;
import org.be.manager.entity.DepartmentUserRole;
import org.be.manager.enums.PermissionKey;
import org.be.manager.perm.service.impl.PermService;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class DepartmentPermService implements IDepartmentPermService {

    private final PermService permService;

    @Override
    public DepartmentTablePerms buildTablePerms() {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();

        boolean canViewAll = permService.hasPermission(primaryRole, PermissionKey.PERM_SYSTEM_DEPARTMENT_LIST_VIEW);
        boolean canViewOnlyOwn = permService.hasPermission(primaryRole, PermissionKey.PERM_SYSTEM_DEPARTMENT_ONLY_OWN_DETAIL_VIEW);

        if (!canViewAll && !canViewOnlyOwn) {
            throw new AccessDeniedException("Unauthorized");
        }

        boolean canViewDetail = permService.hasPermission(primaryRole, PermissionKey.PERM_SYSTEM_DEPARTMENT_DETAIL_VIEW);
        boolean canCreate = permService.hasPermission(primaryRole, PermissionKey.PERM_SYSTEM_DEPARTMENT_CREATE);

        boolean viewOnlyOwn = !canViewAll && canViewOnlyOwn;
        UUID ownDepartmentId = viewOnlyOwn && primaryRole.getDepartment() != null
                ? primaryRole.getDepartment().getId()
                : null;

        return new DepartmentTablePerms(viewOnlyOwn, ownDepartmentId, canViewDetail, canCreate);
    }

    @Override
    public DepartmentDetailPerms buildDetailPerms() {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        return new DepartmentDetailPerms(
                permService.hasPermission(primaryRole, PermissionKey.PERM_SYSTEM_DEPARTMENT_UPDATE),
                permService.hasPermission(primaryRole, PermissionKey.PERM_SYSTEM_USER_DETAIL_VIEW)
        );
    }

    @Override
    public void checkGetById(UUID departmentId) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_SYSTEM_DEPARTMENT_DETAIL_VIEW);
    }

    @Override
    public void checkCreate() {
        permService.requireCurrentUserPermission(PermissionKey.PERM_SYSTEM_DEPARTMENT_CREATE);
    }

    @Override
    public void checkUpdate(UUID departmentId) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_SYSTEM_DEPARTMENT_UPDATE);
    }

    @Override
    public boolean isPermittedToUpdateStatus() {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        return permService.hasPermission(primaryRole, PermissionKey.PERM_SYSTEM_DEPARTMENT_UPDATE_STATUS);
    }
}