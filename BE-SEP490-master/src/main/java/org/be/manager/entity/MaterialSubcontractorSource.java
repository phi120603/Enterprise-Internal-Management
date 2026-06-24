package org.be.manager.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

import java.util.Date;

@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Builder
@Table(name = "Material_Subcontractor_Source")
public class MaterialSubcontractorSource extends BaseEntity {
    @Column(name = "Price")
    private Double price;
    @Column(name = "Imported_Quantity")
    private Integer importedQuantity;
    @Column(name = "Delivery_Date")
    private Date deliveryDate;

    /// Relation
    //Item
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Item_Id")
    @JsonIgnore
    private Item item;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Subcontractor_Id")
    @JsonIgnore
    private Subcontractor subcontractor;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Supplier_Id")
    @JsonIgnore
    private Supplier supplier;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Sample_Item_Id")
    @JsonIgnore
    private SampleItem sampleItem;

    // party

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "party_id")
    @JsonIgnore
    private Party party;
}
