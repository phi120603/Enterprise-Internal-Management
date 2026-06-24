package org.be.manager.security.repository;

import org.be.manager.entity.Role;
import org.be.manager.enums.CodeRole;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface RoleRepository extends JpaRepository<Role, UUID> {
    Optional<Role> findByCodeRole(CodeRole codeRole);
}
