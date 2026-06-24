package org.be.manager.perm.service.impl;

import lombok.RequiredArgsConstructor;
import org.be.manager.entity.Department;
import org.be.manager.entity.DepartmentPermissionRole;
import org.be.manager.entity.Permission;
import org.be.manager.entity.Role;
import org.be.manager.perm.dto.request.UpdatePermItemDto;
import org.be.manager.perm.dto.response.PermDetailDto;
import org.be.manager.perm.dto.response.PermTableDto;
import org.be.manager.perm.repository.DeptPermRoleRepository;
import org.be.manager.perm.repository.PermRepository;
import org.be.manager.security.repository.RoleRepository;
import org.be.manager.perm.service.interfaces.IPermManagementDomainService;
import org.be.manager.enums.CodeRole;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class PermManagementDomainService implements IPermManagementDomainService {

    @Autowired
    private PermRepository permRepository;

    @Autowired
    private DeptPermRoleRepository deptPermRoleRepository;

    @Autowired
    private RoleRepository roleRepository;

    @Override
    @Transactional(readOnly = true)
    public List<PermTableDto> getAllPermissions() {
        return permRepository.findAllByOrderBySortIndexAscIdAsc().stream()
                .map(p -> new PermTableDto(
                        p.getId(),
                        p.getPermissionName(),
                        p.getPermissionDescription(),
                        Boolean.TRUE.equals(p.getAdminPermission()),
                        p.getPermissionType()
                ))
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<PermDetailDto> getPermDetails(UUID permId) {
        return deptPermRoleRepository.findByPermission_IdOrderByDepartment_SortIndexAscRole_SortIndexAscIdAsc(permId).stream()
                .map(dpr -> new PermDetailDto(
                        dpr.getId(),
                        dpr.getDepartment() != null ? dpr.getDepartment().getId() : null,
                        dpr.getDepartment() != null ? dpr.getDepartment().getDepartmentName() : null,
                        dpr.getRole() != null ? dpr.getRole().getId() : null,
                        dpr.getRole() != null ? dpr.getRole().getRoleName() : null,
                        dpr.getRole() != null ? dpr.getRole().getCodeRole() : null,
                        Boolean.TRUE.equals(dpr.getPermit())
                ))
                .toList();
    }

    @Override
    @Transactional
    public void updatePerm(UUID permId, String description, List<UpdatePermItemDto> permList) {
        if (description != null) {
            Permission permission = permRepository.findById(permId)
                    .orElseThrow(() -> new IllegalArgumentException("Permission not found: " + permId));
            permission.setPermissionDescription(description);
            permRepository.save(permission);
        }

        if (permList != null) {
            for (UpdatePermItemDto item : permList) {
                DepartmentPermissionRole dpr = deptPermRoleRepository.findById(item.getId())
                        .orElseThrow(() -> new IllegalArgumentException("DepartmentPermissionRole not found: " + item.getId()));
                dpr.setPermit(item.isPermit());
                deptPermRoleRepository.save(dpr);
            }
        }
    }

    @Override
    @Transactional
    public void seedForDepartment(Department department) {
        List<Role> roles = roleRepository.findAll();
        List<Permission> permissions = permRepository.findAllByOrderBySortIndexAscIdAsc();

        List<DepartmentPermissionRole> permRows = new ArrayList<>();
        for (Permission perm : permissions) {
            for (Role role : roles) {
                permRows.add(DepartmentPermissionRole.builder()
                        .department(department)
                        .role(role)
                        .permission(perm)
                        .permit(role.getCodeRole() == CodeRole.ROLE_ADMIN
                                ? Boolean.TRUE
                                : perm.getPermitByDefault() != null ? perm.getPermitByDefault() : Boolean.FALSE)
                        .build());
            }
        }
        deptPermRoleRepository.saveAll(permRows);
    }
}
