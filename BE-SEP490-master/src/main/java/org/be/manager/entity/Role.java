package org.be.manager.entity;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import org.be.manager.enums.CodeRole;

import java.util.List;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Builder
@Table(name = "Roles")
public class Role extends BaseEntity {
    @Column(name = "Role_Name")
    private String roleName;

    //enum
    @Column(name = "Code_Role")
    @Enumerated(EnumType.STRING)
    private CodeRole codeRole;

    @Column(name = "Sort_Index")
    private Integer sortIndex;

    //// Reltion

    //DepartmentUseROle
    @OneToMany(mappedBy = "role", fetch = FetchType.LAZY)
    @JsonIgnore
    private List<DepartmentUserRole>  departmentUserRoles;

    //// Relation
    @OneToMany(mappedBy = "role", fetch = FetchType.LAZY)
    @JsonIgnore
    private List<DepartmentPermissionRole>  departmentPermissionRoles;
}
