package org.be.manager.security.repository;

import org.be.manager.entity.Users;
import org.be.manager.enums.CodeRole;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface MyAppUserRepository extends JpaRepository<Users, UUID> {
    Optional<Users> findByEmail(String email);
    Optional<Users> findById(UUID id);

    @Query(value = """
            select u from Users u
            left join fetch u.departmentUserRoles dur
            left join fetch dur.role
            left join fetch dur.department
            where u.email = :email""")
    Optional<Users> findByEmailWithRoles(@Param("email") String email);

    @Query("""
        SELECT DISTINCT u FROM Users u
        JOIN u.departmentUserRoles dur
        JOIN dur.department d
        JOIN dur.role r
        WHERE d.departmentCode = :deptCode
          AND r.codeRole = :roleCode
    """)
    List<Users> findByDepartmentAndRole(
            @Param("deptCode") String deptCode,
            @Param("roleCode") CodeRole roleCode
    );

    @Query("""
    SELECT DISTINCT u FROM Users u
    JOIN u.departmentUserRoles dur
    JOIN dur.department d
    WHERE d.departmentCode = :deptCode
""")
    List<Users> findByDepartmentCode(@Param("deptCode") String deptCode);

    @Query("""
    SELECT DISTINCT u FROM Users u
    JOIN u.departmentUserRoles dur
    JOIN dur.role r
    WHERE r.codeRole = :roleCode
""")
    List<Users> findByCodeRole(@Param("roleCode") CodeRole roleCode);
}
