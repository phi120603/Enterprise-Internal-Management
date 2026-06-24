package org.be.manager.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import org.be.manager.enums.PermissionKey;
import org.be.manager.enums.PermissionType;

import java.util.List;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Table (name = "Permission")
public class Permission extends BaseEntity{
    @Column(name = "Permission_Name")
    @Lob
    private String permissionName;

    @Column(name = "Permission_Description")
    @Lob
    private String permissionDescription;

    @Column(name = "Admin_Permission")
    private Boolean adminPermission;

    //enum
    @Column(name = "Permission_Type")
    @Enumerated(EnumType.STRING)
    private PermissionType permissionType;

    @Column(name = "Permission_Key")
    @Enumerated(EnumType.STRING)
    private PermissionKey permissionKey;

    @Column(name = "Sort_Index")
    private Integer sortIndex;

    @Column(name = "Permit_By_Default")
    private Boolean permitByDefault;

    //// Relation
    @OneToMany(mappedBy = "permission", fetch = FetchType.LAZY)
    @JsonIgnore
    private List<DepartmentPermissionRole>  departmentPermissionRoles;
}
