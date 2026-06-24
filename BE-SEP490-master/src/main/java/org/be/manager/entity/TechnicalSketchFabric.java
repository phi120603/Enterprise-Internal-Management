package org.be.manager.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
@Entity
@Table(name = "Technical_Sketch_Fabric")
public class TechnicalSketchFabric extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Technical_Sketch_Id")
    @JsonIgnore
    private TechnicalSketch technicalSketch;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Fabric_Category_Id")
    private FabricCategory fabricCategory;

    @Column(name = "Quantity")
    private Double quantity;

    @Column(name = "Unit")
    private String unit;

    @Column(name = "Note")
    @Lob
    private String note;

    @Column(name = "Qualify")
    @Lob
    private String qualify;
}
