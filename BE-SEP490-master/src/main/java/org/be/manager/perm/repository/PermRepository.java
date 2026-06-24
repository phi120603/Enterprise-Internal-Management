package org.be.manager.perm.repository;

import org.be.manager.entity.Permission;
import org.be.manager.enums.PermissionKey;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

import java.util.Optional;
import java.util.UUID;

public interface PermRepository extends JpaRepository<Permission, UUID> {
    Optional<Permission> findByPermissionKey(PermissionKey permissionKey);
    List<Permission> findAllByOrderBySortIndexAscIdAsc();
}
