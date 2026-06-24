package org.be.manager.bod.repository;


import org.be.manager.bod.dto.response.user.UserDetailDto;
import org.be.manager.entity.DepartmentUserRole;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface ManagerUserRepository extends JpaRepository<DepartmentUserRole, UUID> {
    @Query("""
        select new org.be.manager.bod.dto.response.user.UserDetailDto(
            u.id,
            u.username,
            u.userStatus,
            
            d.id,
            d.departmentName,
            d.departmentCode,
            r.id,
            r.roleName,
            r.codeRole,
            
            u.fullName,
            u.citizenId,
            u.address,
            u.phoneNumber,
            u.email,
            null
        )
        from DepartmentUserRole dur
        left join dur.user u
        left join dur.department d
        left join dur.role r
            where u.id = :id
    """)
    UserDetailDto getUserById(@Param("id") UUID id);

    @Query("""
        select dur
        from DepartmentUserRole dur
        where dur.user.id = :userId
    """)
    List<DepartmentUserRole> findByUserId(@Param("userId") UUID userId);
}
