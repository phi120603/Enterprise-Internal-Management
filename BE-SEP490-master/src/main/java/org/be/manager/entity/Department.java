package org.be.manager.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import org.be.manager.enums.DepartmentStatus;

import java.util.List;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Table (name = "Department")
public class Department extends BaseEntity{
    @Column(name = "Department_Name")
    private String departmentName;
    @Column(name = "Department_Code")
    private String departmentCode;
    @Column(name = "Department_Description")
    @Lob
    private String departmentDescription;

    //enum
    @Column(name = "Department_Status")
    @Enumerated(EnumType.STRING)
    private DepartmentStatus departmentStatus;

    @Column(name = "Sort_Index")
    private Integer sortIndex;

    //// Relation
    //DepartmentUserRole
    @OneToMany(mappedBy = "department", fetch = FetchType.LAZY)
    @JsonIgnore
    private List<DepartmentUserRole>  departmentUserRoles;

    @OneToMany(mappedBy = "department", fetch = FetchType.LAZY)
    @JsonIgnore
    private List<DepartmentPermissionRole>  departmentPermissionRoles;
}
