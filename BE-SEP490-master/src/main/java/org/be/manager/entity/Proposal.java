package org.be.manager.entity;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import org.be.manager.enums.ProposalType;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Entity
@Table(name = "Proposal")
public class Proposal extends BaseEntity {
    @Column(name = "Proposal_Description")
    @Lob
    private String proposalDescription;
    // enum
    @Column(name = "Proposal_Type")
    @Enumerated(EnumType.STRING)
    private ProposalType proposalType;

    /// /Relation
    //Application
    @OneToOne
    @JoinColumn(name = "Application_Id")
    @JsonIgnore
    private Application application;

    @OneToOne
    @JoinColumn(name = "Draft_Id")
    private Draft draft;

    @OneToOne
    @JoinColumn(name = "Technical_Sketch_Id")
    private TechnicalSketch technicalSketch;
}
