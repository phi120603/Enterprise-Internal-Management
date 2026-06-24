package org.be.manager.entity;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import org.be.manager.enums.SketchStatus;

import java.time.LocalDate;
import java.util.Set;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Entity
@Table(name = "Technical_Sketch")
public class TechnicalSketch extends BaseEntity{
    @Column(name = "Technical_Sketch_Name")
    private String technicalSketchName;
    @Column(name = "Technical_Sketch_Type")
    private String technicalSketchType;
    @Column(name = "Note")
    @Lob
    private String note;
    @Column(name = "Qualify")
    @Lob
    private String qualify;
    @Column(name = "Version_No")
    private Integer version;
    @Column(name = "Create_At")
    private LocalDate createAt;
    @Column(name = "Update_At")
    private LocalDate updateAt;

    @Column(name = "Sketch_Status")
    @Enumerated(EnumType.STRING)
    private SketchStatus sketchStatus;

    ////Relation
    //User
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Create_By")
    @JsonIgnore
    private Users user;

    @OneToOne(mappedBy = "technicalSketch", cascade = CascadeType.ALL)
    private Proposal proposal;

    @OneToMany(mappedBy = "technicalSketch", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JsonIgnore
    private Set<Record> records;

    @OneToMany(mappedBy = "technicalSketch", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JsonIgnore
    private Set<TechnicalSketchFabric> technicalSketchFabrics;

    //Draft
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Draft_Id")
    @JsonIgnore
    private Draft draft;
}
