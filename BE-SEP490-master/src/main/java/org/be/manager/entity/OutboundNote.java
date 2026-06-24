package org.be.manager.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import org.be.manager.enums.ItemCategory;

import java.util.List;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Entity
@Table(name = "Outbound_Note")
public class OutboundNote extends BaseEntity {
    @Column(name = "Note")
    @Lob
    private String note;

    @Column(name = "Outbound_Item_Category")
    @Enumerated(EnumType.STRING)
    private ItemCategory outboundItemCategory;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Application_Id")
    @JsonIgnore
    private Application application;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Hard_Grn_Id")
    @JsonIgnore
    private HardGrn hardGrn;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "QC_Id")
    @JsonIgnore
    private QC qc;

    @OneToOne(mappedBy = "outboundNote")
    private Record record;

    @OneToMany(mappedBy = "outboundNote",fetch = FetchType.LAZY)
    @JsonIgnore
    private List<ItemOutbound> itemOutbounds;
}
