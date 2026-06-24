package org.be.manager.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import org.be.manager.enums.SourceType;
import org.be.manager.enums.TransactionType;

import java.util.Date;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Builder
@Table(name = "Warehouse_Transaction")
public class WarehouseTransaction extends BaseEntity{
    @Column(name = "Source_Id")
    private String sourceId;
    @Column(name = "Create_At")
    private Date createAt;

    //enum
    @Column(name = "Source_Type")
    @Enumerated(EnumType.STRING)
    private SourceType sourceType;
    @Column(name = "Transaction_Type")
    @Enumerated(EnumType.STRING)
    private TransactionType transactionType;

    /// /Relation
    //Warehouse
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Warehouse_Id")
    @JsonIgnore
    private Warehouse warehouse;

    //User
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Create_By")
    @JsonIgnore
    private Users user;

    //Item
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Item_Id")
    @JsonIgnore
    private Item item;
}
