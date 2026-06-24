package org.be.manager.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.be.manager.enums.ItemCategory;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "QC_Item")
public class QCItem extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "QC_Id")
    private QC qc;

    @Column(name = "Item_Name")
    private String itemName;

    @Column(name = "Note")
    @Lob
    private String note;

    @Column(name = "Is_Passed")
    private Boolean isPassed; // checkbox

    @Column(name = "Type")
    @Enumerated(EnumType.STRING)
    private ItemCategory type;
}
