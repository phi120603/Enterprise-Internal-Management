package org.be.manager.entity;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

import java.util.List;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Entity
@Table(name = "Fabric_Category")
public class FabricCategory extends BaseEntity {
    @Column(name = "Fabric_Category_Name")
    private String fabricCategoryName;
    @Column(name = "Fabric_Category_Code")
    private String fabricCategoryCode;
    @Column(name = "Material")
    private String material;
    @Column(name = "Note")
    @Lob
    private String note;

    /// /Relation
    //FabricCategoryDraft
//    @OneToMany(mappedBy = "fabricCategory")
//    private List<FabricCategoryDraft> fabricCategoryDrafts;
    @OneToMany(mappedBy = "fabricCategory", fetch = FetchType.LAZY)
    @JsonIgnore
    private List<TechnicalSketchFabric> technicalSketchFabrics;
}
