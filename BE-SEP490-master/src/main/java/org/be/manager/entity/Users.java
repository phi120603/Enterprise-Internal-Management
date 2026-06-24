package org.be.manager.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import org.be.manager.enums.UserStatus;

import java.util.List;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Table (name = "Users")
public class Users extends BaseEntity{
    @Column(name = "User_Name")
    private String username;
    @Column(name = "Email")
    private String email;
    @Column(name = "Password")
    private String password;
    @Column(name = "Full_Name")
    private String fullName;
    @Column(name = "Citizen_Id")
    private String citizenId;
    @Column(name = "Address")
    private String address;
    @Column(name = "Phone_Number")
    private String phoneNumber;

    //enum
    @Column(name = "User_Status")
    @Enumerated(EnumType.STRING)
    private UserStatus userStatus;

    /// /REaltion
    //DepartmentUserRole
    @OneToMany(mappedBy = "user", fetch = FetchType.LAZY)
    @JsonIgnore
    private List<DepartmentUserRole> departmentUserRoles;

    //Drawing
    @OneToMany(mappedBy = "user", fetch = FetchType.LAZY)
    @JsonIgnore
    private List<Drawing> drawing;

    //Application
    @OneToMany(mappedBy = "user", fetch = FetchType.LAZY)
    @JsonIgnore
    private List<Application> applications;

    //ApplicationLog
    @OneToMany(mappedBy = "user", fetch = FetchType.LAZY)
    @JsonIgnore
    private List<ApplicationLog> applicationLogs;

    //WarehouseTransaction
    @OneToMany(mappedBy = "user", fetch = FetchType.LAZY)
    @JsonIgnore
    private List<WarehouseTransaction> warehouseTransactions;

    //Notification
    @OneToMany(fetch = FetchType.LAZY)
    @JoinColumn(name = "Notify_For")
    @JsonIgnore
    private List<Notification> notificationList;

    @OneToMany(mappedBy = "assignee", fetch = FetchType.LAZY)
    @JsonIgnore
    private List<TaskAssignee> taskAssignees;
}
