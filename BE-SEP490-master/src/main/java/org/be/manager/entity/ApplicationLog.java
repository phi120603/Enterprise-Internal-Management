package org.be.manager.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

import java.util.List;

@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Builder
@Table(name = "Application_Log")
public class ApplicationLog extends BaseEntity{
    @Column(name = "Application_Log_Action")
    private String applicationLogAction;
    @Column(name = "Old_Status")
    private String oldStatus;
    @Column(name = "New_Status")
    private String newStatus;
    @Column(name = "Action_At")
    private String actionAt;
    @Column(name = "Note")
    private String note;

    /// /Relation
    //Application
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Application_Id")
    @JsonIgnore
    private Application application;

    //User
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Action_By")
    @JsonIgnore
    private Users user;

    //Notification
    @OneToMany(fetch = FetchType.LAZY)
    @JoinColumn(name = "applicationLog")
    @JsonIgnore
    private List<Notification> notificationList;
}
