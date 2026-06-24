package org.be.manager.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import org.be.manager.enums.DraftStatus;

import java.time.LocalDate;
import java.util.Set;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Builder
@Table(name = "Drafts")
public class Draft extends BaseEntity {
    @Column(name = "Draft_Name")
    private String draftName;
    @Column(name = "Version_No")
    private int versionNo;
    @Column(name = "Draft_Description")
    @Lob
    private String draftDescription;
    @Column(name = "Create_At")
    private LocalDate createAt;
    @Column(name = "Update_At")
    private LocalDate updateAt;


    //enum
    @Column(name = "Draft_Status")
    @Enumerated(EnumType.STRING)
    private DraftStatus draftStatus;

    ////Relation
    //User
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Create_By")
    @JsonIgnore
    private Users user;
    //Drawing
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Drawing_Id")
    @JsonIgnore
    private Drawing drawing;

    @OneToOne(mappedBy = "draft", cascade = CascadeType.ALL)
    private Proposal proposal;
    //TechnicalSketch
    @OneToMany(mappedBy = "draft")
    @JsonIgnore
    private Set<TechnicalSketch> technicalSketches;
}
