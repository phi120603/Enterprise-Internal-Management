package org.be.manager.perm.repository;

import org.be.manager.entity.DepartmentPermissionRole;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface DeptPermRoleRepository extends JpaRepository<DepartmentPermissionRole, UUID> {
    List<DepartmentPermissionRole> findByPermission_IdOrderByDepartment_SortIndexAscRole_SortIndexAscIdAsc(UUID permissionId);
    DepartmentPermissionRole findByDepartment_IdAndRole_IdAndPermission_Id(UUID departmentId, UUID roleId, UUID permissionId);
}
