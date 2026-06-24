package org.be.manager.entity;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import org.be.manager.enums.QCResult;
import org.be.manager.enums.QCType;

import java.util.List;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Entity
@Table(name = "QC")
public class QC extends BaseEntity {
    @Column(name = "QC_Name")
    private String qcName;
    @Column(name = "Proposal_description")
    private String proposalDescription;
    @Column(name = "Description")
    private  String desscription;
    @Column(name = "Error_rate")
    private Double errorRate;

    //enum
    @Column(name = "Result")
    @Enumerated(EnumType.STRING)
    private QCResult result;

    @Column(name = "Type")
    @Enumerated(EnumType.STRING)
    private QCType type;

    /// /Relation
    @OneToMany(mappedBy = "qc", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    @JsonIgnore
    private List<QCItem> items;

    //Application
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Application_Id")
    @JsonIgnore
    private Application application;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Soft_Grn_Id")
    @JsonIgnore
    private SoftGrn softGrn;

    @OneToOne(mappedBy = "qc")
    private ReplacementOrder replacementOrder;

    @OneToOne(mappedBy = "qc")
    private HardGrn hardGrn;
}
