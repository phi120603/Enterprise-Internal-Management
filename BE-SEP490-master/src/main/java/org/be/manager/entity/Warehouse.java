package org.be.manager.entity;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import org.be.manager.enums.WarehouseStatus;
import org.be.manager.enums.WarehouseType;

import java.util.Date;
import java.util.List;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Entity
@Table(name = "Warehouse")
public class Warehouse extends BaseEntity {
    @Column(name = "Warehouse_Code")
    private String warehouseCode;
    @Column(name = "Warehouse_Name")
    private String warehouseName;
    @Column(name = "Warehouse_Description")
    @Lob
    private String warehouseDescription;

    @Column(name = "Create_At")
    private Date createAt;

    //enum
    @Column(name = "Warehouse_Type")
    @Enumerated(EnumType.STRING)
    private WarehouseType warehouseType;
    @Column(name = "Warehouse_Status")
    @Enumerated(EnumType.STRING)
    private WarehouseStatus warehouseStatus;

    /// /Reltion
    //Application
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "User_Id")
    @JsonIgnore
    private Users user;

    //WarehouseTransaction
    @OneToMany(mappedBy = "warehouse", fetch = FetchType.LAZY)
    @JsonIgnore
    private List<WarehouseTransaction> warehouseTransactions;
    //Item
    @OneToMany(mappedBy = "warehouse", fetch = FetchType.LAZY)
    @JsonIgnore
    private List<Item> items;

}
