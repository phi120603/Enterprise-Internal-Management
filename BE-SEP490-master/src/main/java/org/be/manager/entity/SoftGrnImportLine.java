package org.be.manager.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Entity
@Table(name = "Soft_Grn_Import_Line")
public class SoftGrnImportLine extends BaseEntity {
    @Column(name = "Imported_Quantity")
    private Integer importedQuantity;

    @Column(name = "Unit_Price")
    private Double unitPrice;

    @Column(name = "Item_Code")
    private String itemCode;

    @Column(name = "Item_Name")
    private String itemName;

    @Column(name = "Sku_Code")
    private String skuCode;

    @Column(name = "Item_Category")
    private String itemCategory;

    @Column(name = "Fabric_Category_Sketch_Id")
    private String fabricCategorySketchId;

    @Column(name = "Sketch_Id")
    private String sketchId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Soft_Grn_Id")
    @JsonIgnore
    private SoftGrn softGrn;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Item_Id")
    @JsonIgnore
    private Item item;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Warehouse_Id")
    @JsonIgnore
    private Warehouse warehouse;
}
