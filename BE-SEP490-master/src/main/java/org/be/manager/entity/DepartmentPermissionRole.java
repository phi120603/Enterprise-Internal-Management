package org.be.manager.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Entity
@Table(name = "Department_Permission_Role")
public class DepartmentPermissionRole extends BaseEntity {

    ////Reltiom
    //Role
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Role_Id")
    @JsonIgnore
    private Role role;
    //Deparment
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Department_Id")
    @JsonIgnore
    private Department department;
    //Permissions
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Permission_Id")
    @JsonIgnore
    private Permission permission;

    @Column(name = "Permit")
    private Boolean permit;
}
