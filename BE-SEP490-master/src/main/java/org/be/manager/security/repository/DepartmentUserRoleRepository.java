package org.be.manager.security.repository;

import org.be.manager.entity.DepartmentUserRole;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface DepartmentUserRoleRepository extends JpaRepository<DepartmentUserRole, UUID> {
}
