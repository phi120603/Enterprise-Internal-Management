package org.be.manager.entity;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import lombok.*;
import org.be.manager.enums.PlanStatus;
import org.be.manager.enums.PlanType;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Entity
@Table(name = "Plans")
public class Plan extends BaseEntity {
    @Column(name = "Plan_Name")
    private String planName;
    @Column(name = "Plan_Description")
    @Lob
    private String planDescription;
    @Column(name = "Created_Time")
    private LocalDateTime createdTime;
    @Column(name = "Updated_Time")
    private LocalDateTime updatedTime;
    @Column(name = "Start_Date")
    private LocalDate startDate;
    @Column(name = "Due_Date")
    private LocalDate dueDate;
    @Column(name = "Budget")
    private Integer budget;
    @Column(name = "Progress")
    private Double progress;
    @Column(name = "Spi")
    private Double spi;
    @Column(name = "Ev")
    private Double ev;
    @Column(name = "Pv")
    private Double pv;
    @Column(name = "Pv_At_date")
    private Double pvAtDate;

    @Enumerated(EnumType.STRING)
    private PlanType planType;

    @Enumerated(EnumType.STRING)
    private PlanStatus planStatus;

    /// /Relation
    //
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "design_plan_id")
    private Plan designPlan;

    @OneToMany(mappedBy = "designPlan", fetch = FetchType.LAZY)
    @JsonIgnore
    private List<Plan> productionPlans;
    //User
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Create_By")
    @JsonIgnore
    private Users user;
    //Plan Phase
    @OneToMany(mappedBy = "plan", fetch = FetchType.LAZY)
    @JsonIgnore
    private List<PlanPhase> phases;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Project_Id", nullable = false)
    @NotNull(message = "Project must not be null")
    @JsonIgnore
    private Project project;

    @OneToMany(mappedBy = "plan", fetch = FetchType.LAZY)
    @JsonIgnore
    private List<Drawing> drawings;
}
