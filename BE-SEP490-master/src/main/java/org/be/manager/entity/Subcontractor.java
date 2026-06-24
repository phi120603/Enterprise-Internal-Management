package org.be.manager.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import org.be.manager.enums.SubcontractorStatus;

import java.time.LocalDateTime;
import java.util.List;

@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Builder
@Table(name = "Subcontractor")
public class Subcontractor extends BaseEntity{
    @Column(name = "Subcontractor_Name")
    private String subcontractorName;
    @Column(name = "Subcontractor_Address")
    private String subcontractorAddress;
    @Column(name = "Subcontractor_NumberPhone")
    private String subcontractorNumberPhone;
    @Column(name = "Subcontractor_Description")
    private String subcontractorDescription;
    @Column(name = "Create_At")
    private LocalDateTime createAt;
    @Column(name = "Tax_Id")
    private String taxId;
    @Column(name = "Contact_Person_Name")
    private String contactPersonName;
    @Column(name = "Contact_Person_Email")
    private String contactPersonEmail;
    @Column(name = "Contact_Person_Phone")
    private String contactPersonPhone;
    @Column(name = "Service_Category")
    private String serviceCategory;
    @Column(name = "Legal_Documents")
    private String legalDocuments;
    @Column(name = "Performance_Rating")
    private Double performanceRating;

    //enum
    @Column(name = "Subcontractor_Status")
    @Enumerated(EnumType.STRING)
    private SubcontractorStatus subcontractorStatus;

    // Relation
    //MaterialSubcontractorSource
    @OneToMany(mappedBy = "subcontractor", fetch = FetchType.LAZY)
    @JsonIgnore
    private List<MaterialSubcontractorSource> materialSubcontractorSources;

    // Record
    @OneToMany(mappedBy = "subcontractor", fetch = FetchType.LAZY)
    @JsonIgnore
    private List<Record>  records;

    // Party
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Party_Id")
    @JsonIgnore
    private Party party;
}
