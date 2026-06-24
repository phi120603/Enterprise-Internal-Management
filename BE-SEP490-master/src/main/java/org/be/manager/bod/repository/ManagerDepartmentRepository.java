package org.be.manager.bod.repository;

import org.be.manager.bod.dto.response.department.DepartmentDetailDto;
import org.be.manager.bod.dto.response.department.DepartmentTableDto;
import org.be.manager.bod.dto.response.department.DepartmentWorkingUserResponse;
import org.be.manager.entity.Department;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface ManagerDepartmentRepository extends JpaRepository<Department, UUID> {

    boolean existsByDepartmentCode(String departmentCode);

    @Query (  """
        select new org.be.manager.bod.dto.response.department.DepartmentTableDto(
            d.id,
            d.departmentName,
            d.departmentCode,
            d.departmentDescription,
            d.departmentStatus
        )
        from Department d
    """)
    List<DepartmentTableDto> getDepartmentsByHOD();

    @Query("""
         select new org.be.manager.bod.dto.response.department.DepartmentDetailDto(
             d.id,
             d.departmentCode,
             d.departmentName,
             d.departmentDescription,
             d.departmentStatus,
             max(case when r.roleName like 'HOD%' then u.fullName else null end)
         )
         from Department d
         left join DepartmentUserRole dur on dur.department = d
         left join dur.user u
         left join dur.role r
         where d.id = :id
         group by d.id, d.departmentCode, d.departmentName, d.departmentDescription, d.departmentStatus
    """)
    DepartmentDetailDto getDepartmentById(@Param("id") UUID id);

    @Query("""
        select new org.be.manager.bod.dto.response.department.DepartmentWorkingUserResponse(
            u.id,
            u.fullName,
            u.userStatus,
            d.id,
            d.departmentName,
            r.id,
            r.roleName
        )
        from DepartmentUserRole dur
        left join dur.department d
        left join dur.user u
        left join dur.role r
        where d.id = :id
            and u.userStatus = org.be.manager.enums.UserStatus.ACTIVE
    """)
    List<DepartmentWorkingUserResponse> getWorkingUsersByDepartmentId(@Param("id") UUID id);

    @Query("""
        select count(dur)
        from DepartmentUserRole dur
        join dur.user u
        where dur.department.id = :id
            and u.userStatus = org.be.manager.enums.UserStatus.ACTIVE
    """)
    long countActiveUsersByDepartmentId(@Param("id") UUID id);
}
