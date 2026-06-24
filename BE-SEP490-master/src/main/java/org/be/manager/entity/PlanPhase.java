package org.be.manager.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;
import org.be.manager.enums.PhaseStatus;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Entity
@Table(name = "Plan_Phase")
public class PlanPhase extends BaseEntity {

    @Column(name = "phase_name", nullable = false, length = 255)
    @NotBlank(message = "Phase name must not be blank")
    private String phaseName;

    @Column(name = "created_time")
    private LocalDateTime createdTime;

    @Column(name = "start_date", nullable = false)
    @NotNull(message = "Start date must not be null")
    private LocalDate startDate;

    @Column(name = "due_date", nullable = false)
    @NotNull(message = "Due date must not be null")
    private LocalDate dueDate;

    @Column(name = "progress")
    private Double progress;

    @Enumerated(EnumType.STRING)
    @Column(name = "phase_status", nullable = false)
    @NotNull(message = "Phase status must not be null")
    private PhaseStatus phaseStatus;

    // Relation
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "plan_id", nullable = false)
    @NotNull(message = "Plan must not be null")
    @JsonIgnore
    private Plan plan;

    @OneToMany(mappedBy = "planPhase", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnore
    private List<PlanTask> tasks;
}
