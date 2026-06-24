package org.be.manager.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import org.be.manager.enums.ItemCategory;
import org.be.manager.enums.RecordType;

import java.util.List;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Entity
@Table(name = "Record")
public class Record extends BaseEntity {

    @Column(name = "Record_Type")
    @Enumerated(EnumType.STRING)
    private RecordType recordType;

    @Column(name = "Record_Item_Category")
    @Enumerated(EnumType.STRING)
    private ItemCategory recordItemCategory;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Application_Id")
    @JsonIgnore
    private Application application;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Sketch_Id")
    @JsonIgnore
    private TechnicalSketch technicalSketch;

    @OneToMany(mappedBy = "record", fetch = FetchType.LAZY)
    @JsonIgnore
    private List<SoftGrn> softGrns;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Outbound_Note_Id")
    @JsonIgnore
    private OutboundNote outboundNote;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Subcontractor_Id")
    @JsonIgnore
    private Subcontractor subcontractor;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Supplier_Id")
    @JsonIgnore
    private Supplier supplier;
}