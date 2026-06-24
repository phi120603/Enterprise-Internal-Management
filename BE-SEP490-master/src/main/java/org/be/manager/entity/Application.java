package org.be.manager.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import org.be.manager.enums.ApplicationStatus;
import org.be.manager.enums.ApplicationType;
import org.hibernate.annotations.BatchSize;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Set;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Builder
@Table(name = "Application")
public class Application extends BaseEntity {
    @Column(name = "Title")
    private String title;
    @Column(name = "Create_At")
    private LocalDateTime createAt;

    //enum
    @Column(name = "Application_Type")
    @Enumerated(EnumType.STRING)
    private ApplicationType applicationType;
    @Column(name = "Application_Status")
    @Enumerated(EnumType.STRING)
    private ApplicationStatus applicationStatus;

    ////Relation
    //User
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Create_By")
    @JsonIgnore
    private Users user;
    //Drawing
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Drawing_Id")
    @JsonIgnore
    private Drawing drawing;
    //Warehouse
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Warehouse_Id")
    @JsonIgnore
    private Warehouse warehouse;
    //Approval
    @OneToMany(mappedBy = "application", fetch = FetchType.LAZY)
    @BatchSize(size = 100)
    @JsonIgnore
    private Set<Approval> approvals;
    //ApplicationLog
    @OneToMany(mappedBy = "application", fetch = FetchType.LAZY)
    @JsonIgnore
    private List<ApplicationLog>  applicationLogs;
    //Proposal
    @OneToOne(mappedBy = "application")
    private Proposal proposal;

    //Record
    @OneToOne(mappedBy = "application")
    private Record record;

    //SoftGrn
    @OneToOne(mappedBy = "application")
    private SoftGrn softGrn;

    //ReplacementOrder
    @OneToOne(mappedBy = "application")
    private ReplacementOrder replacementOrder;

    //HardGrn
    @OneToOne(mappedBy = "application")
    private HardGrn hardGrn;

    @OneToMany(mappedBy = "application", fetch = FetchType.LAZY)
    @JsonIgnore
    private List<ProposalPayment>  proposalPayments;
    //QC
    @OneToMany(mappedBy = "application", fetch = FetchType.LAZY)
    @JsonIgnore
    private List<QC> qcs;
}
