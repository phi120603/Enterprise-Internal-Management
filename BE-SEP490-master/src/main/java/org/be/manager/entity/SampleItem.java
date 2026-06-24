package org.be.manager.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

import java.util.List;

@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Builder
@Table(name = "Sample_Item")
public class SampleItem extends BaseEntity {
    @Column(name = "Quantity")
    private Integer quantity;

    @OneToOne
    @JoinColumn(name = "Item_Id")
    private Item item;

    @OneToMany(mappedBy = "sampleItem", fetch = FetchType.LAZY)
    @JsonIgnore
    private List<ItemOutbound> itemOutbounds;

    @OneToMany(mappedBy = "sampleItem", fetch = FetchType.LAZY)
    @JsonIgnore
    private List<MaterialSubcontractorSource> materialSubcontractorSources;
}
