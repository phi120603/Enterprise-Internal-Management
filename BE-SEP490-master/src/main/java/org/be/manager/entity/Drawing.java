package org.be.manager.entity;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import org.be.manager.enums.DrawingStatus;

import java.time.LocalDate;
import java.util.List;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Builder
@Table(name = "Drawing")
public class Drawing extends BaseEntity{
    @Column(name = "Drawing_Name")
    private String drawingName;
    @Column(name = "Drawing_Code")
    private String drawingCode;
    @Column(name = "Create_At")
    private LocalDate createAt;
    @Column(name = "Update_At")
    private LocalDate updateAt;

    //enum
    @Column(name = "Drawing_Status")
    @Enumerated(EnumType.STRING)
    private DrawingStatus drawingStatus;

    /// /Reltion
    @ManyToOne
    @JoinColumn(name = "plan_id")
    private Plan plan;
    //User
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Create_By")
    @JsonIgnore
    private Users user;
    //Draft
    @OneToMany(mappedBy = "drawing", fetch = FetchType.LAZY)
    @JsonIgnore
    private List<Draft>  drafts;
    //application
//    @OneToMany(mappedBy = "drawing")
//    private List<Application>  applications;

}
