package org.be.manager.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Entity
@Table(name = "Item_Outbound")
public class ItemOutbound extends BaseEntity {
    @Column(name = "Old_Qty")
    private Integer oldQuantity;

    @Column(name = "Exported_Qty")
    private Integer exportedQuantity;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Outbound_Note_Id")
    @JsonIgnore
    private OutboundNote outboundNote;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Item_Id")
    @JsonIgnore
    private Item item;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Sample_Item_Id")
    @JsonIgnore
    private SampleItem sampleItem;
}
