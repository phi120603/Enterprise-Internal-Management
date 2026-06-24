package org.be.manager.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

import java.util.List;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Entity
@Table(name = "Soft_Grn")
public class SoftGrn extends BaseEntity {
    /// /Relation
    //Application
    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Application_Id")
    @JsonIgnore
    private Application application;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Record_Id")
    @JsonIgnore
    private Record record;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Replacement_Order_Id")
    @JsonIgnore
    private ReplacementOrder replacementOrder;

    @OneToOne(mappedBy = "softGrn")
    @JsonIgnore
    private QC qc;

    @OneToMany(mappedBy = "softGrn",fetch = FetchType.LAZY)
    @JsonIgnore
    private List<SoftGrnImportLine> importLines;
}
