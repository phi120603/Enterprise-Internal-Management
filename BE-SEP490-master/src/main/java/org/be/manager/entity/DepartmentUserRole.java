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
@Table(name = "Department_User_Role")
public class DepartmentUserRole extends BaseEntity {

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
    //Users
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "User_Id")
    @JsonIgnore
    private Users user;
}
