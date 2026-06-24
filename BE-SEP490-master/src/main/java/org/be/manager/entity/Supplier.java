package org.be.manager.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import org.be.manager.enums.SupplierStatus;

import java.time.LocalDateTime;
import java.util.List;

@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Entity
@Table(name = "Supplier")
public class Supplier extends BaseEntity{
    @Column(name = "Supplier_Name")
    private String supplierName;
    @Column(name = "Supplier_Address")
    private String supplierAddress;
    @Column(name = "Supplier_NumberPhone")
    private String supplierNumberPhone;

    @Column(name = "Create_at")
    private LocalDateTime createAt;
    @Column(name = "Supplier_Description")
    private String supplierDescription;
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
    @Column(name = "Supplier_Status")
    @Enumerated(EnumType.STRING)
    private SupplierStatus supplierStatus;

    //MeterialSubcontractorSource
    @OneToMany(mappedBy = "supplier", fetch = FetchType.LAZY)
    @JsonIgnore
    private List<MaterialSubcontractorSource>  materialSubcontractorSources;

    // Record
    @OneToMany(mappedBy = "supplier", fetch = FetchType.LAZY)
    @JsonIgnore
    private List<Record>  records;

    // Party
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Party_id")
    @JsonIgnore
    private Party party;
}
