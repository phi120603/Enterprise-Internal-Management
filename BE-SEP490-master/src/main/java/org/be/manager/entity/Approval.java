package org.be.manager.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import org.be.manager.enums.ApprovedStatus;

import java.util.Date;

@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Builder
@Table(name = "Approval")
public class Approval extends BaseEntity{
    @Column(name = "Step_No")
    private Integer stepNo;
    @Column(name = "Comment")
    @Lob
    private String comment;
    @Column(name = "Approved_At")
    private Date approvedAt;

    //enum
    @Column(name = "Approval_Status")
    @Enumerated(EnumType.STRING)
    private ApprovedStatus approvalStatus;

    /// /Relation
    //User
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Approved_By")
    @JsonIgnore
    private Users user;

    //Application
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Application_Id")
    @JsonIgnore
    private Application application;

}
