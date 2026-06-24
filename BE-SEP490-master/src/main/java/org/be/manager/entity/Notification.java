package org.be.manager.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Builder
@Table(name = "Notification")
public class Notification extends BaseEntity{
    @Column(name = "Notification_Title")
    private String notificationTitle;
    @Column(name = "Notification_Detail")
    private String notificationDetail;
    @Column(name = "Created_At")
    private LocalDateTime createdAt;
    @Column(name = "Is_Read")
    private boolean isRead;

    /// /Relation
    //Application
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Application_Log_Id")
    @JsonIgnore
    private ApplicationLog applicationLog;

    //User
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Notify_For")
    @JsonIgnore
    private Users notifyFor;

}
