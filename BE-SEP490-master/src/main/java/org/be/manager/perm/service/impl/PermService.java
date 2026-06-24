package org.be.manager.perm.service.impl;

import lombok.RequiredArgsConstructor;
import org.be.manager.entity.DepartmentPermissionRole;
import org.be.manager.entity.DepartmentUserRole;
import org.be.manager.entity.Permission;
import org.be.manager.entity.Users;
import org.be.manager.enums.PermissionKey;
import org.be.manager.perm.repository.DeptPermRoleRepository;
import org.be.manager.perm.repository.PermRepository;
import org.be.manager.perm.service.interfaces.IPermService;
import org.be.manager.util.AuthenticationUtil;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class PermService implements IPermService {

    private final PermRepository permRepository;

    private final DeptPermRoleRepository deptPermRoleRepository;

    public static PermissionKey selectAdminScopedKey(Boolean adminPermission, PermissionKey adminKey, PermissionKey nonAdminKey) {
        return Boolean.TRUE.equals(adminPermission) ? adminKey : nonAdminKey;
    }

    public void requireCurrentUserPermission(PermissionKey key) {
        if (!hasPermission(getPrimaryRole(), key)) {
            throw new AccessDeniedException("Access denied: missing " + key);
        }
    }

    public DepartmentUserRole getPrimaryRole() {
        Users currentUser = AuthenticationUtil.getCurrentUser();
        if (currentUser == null) return null;
        List<DepartmentUserRole> roles = currentUser.getDepartmentUserRoles();
        return (roles != null && !roles.isEmpty()) ? roles.get(0) : null;
    }

    public boolean hasPermission(DepartmentUserRole dur, PermissionKey key) {
        if (dur == null || dur.getDepartment() == null || dur.getRole() == null) return false;
        Optional<Permission> permOpt = permRepository.findByPermissionKey(key);
        if (permOpt.isEmpty()) return false;
        DepartmentPermissionRole dpr = deptPermRoleRepository.findByDepartment_IdAndRole_IdAndPermission_Id(
                dur.getDepartment().getId(),
                dur.getRole().getId(),
                permOpt.get().getId()
        );
        return dpr != null && Boolean.TRUE.equals(dpr.getPermit());
    }
}
