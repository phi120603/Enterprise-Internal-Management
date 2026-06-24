package org.be.manager.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import org.be.manager.enums.ItemCategory;
import org.be.manager.enums.ItemStatus;

import java.time.LocalDateTime;
import java.util.List;

@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Builder
@Table(name = "Item")
public class Item extends BaseEntity {
    @Column(name = "Item_Code")
    private String itemCode;
    @Column(name = "Item_Name")
    private String itemName;
    @Column(name = "Sku_Code")
    private String skuCode;
    @Column(name = "Item_Description")
    private String itemDescription;
    @Column(name = "Item_Actual_Description")
    @Lob
    private String itemActualDescription;
    @Column(name = "Weighted_Average")
    private Double weightedAverage;
    @Column(name = "Total_Inbound_Qty")
    private Integer totalInboundQty;
    @Column(name = "Total_Inbound_Value")
    private Double totalInboundValue;

    @Column(name = "Quantity")
    private Integer quantity;
    @Column(name = "Last_update")
    private LocalDateTime lastUpdate;
    @Column(name = "Reserved_quantity")
    private Integer reservedQuantity;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Warehouse_Id")
    @JsonIgnore
    private Warehouse warehouse;

    //enum
    @Column(name = "Item_Category")
    @Enumerated(EnumType.STRING)
    private ItemCategory itemCategory;
    @Column(name = "Item_Status")
    @Enumerated(EnumType.STRING)
    private ItemStatus itemStatus;

    // Relation
    //WarehouseTransaction
    @OneToMany(mappedBy = "item", fetch = FetchType.LAZY)
    @JsonIgnore
    private List<WarehouseTransaction> warehouseTransactions;
    //TerrillSubcontractorSource
    @OneToMany(mappedBy = "item", fetch = FetchType.LAZY)
    @JsonIgnore
    private List<MaterialSubcontractorSource> materialSubcontractorSources;

    @OneToMany(mappedBy = "item", fetch = FetchType.LAZY)
    @JsonIgnore
    private List<SoftGrnImportLine> softGrnImportLines;

    @OneToMany(mappedBy = "item", fetch = FetchType.LAZY)
    @JsonIgnore
    private List<ItemOutbound> itemOutbounds;

    @OneToOne(mappedBy = "item", cascade = CascadeType.ALL)
    private SampleItem sampleItem;

    @PrePersist
    @PreUpdate
    private void normalizeStockFields() {
        if (quantity == null) {
            quantity = 0;
        }
        if (reservedQuantity == null) {
            reservedQuantity = 0;
        }
        if (quantity < 0) {
            quantity = 0;
        }
        if (reservedQuantity < 0) {
            reservedQuantity = 0;
        }
        if (lastUpdate == null) {
            lastUpdate = LocalDateTime.now();
        }
    }
}
