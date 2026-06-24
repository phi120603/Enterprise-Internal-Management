package org.be.manager.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.PositiveOrZero;
import lombok.*;
import org.be.manager.enums.TaskStatus;
import org.be.manager.enums.TaskType;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Entity
@Table(name = "Plan_Task")
public class PlanTask extends BaseEntity {

    @Column(name = "task_name", nullable = false, length = 255)
    @NotBlank(message = "Task name must not be blank")
    private String taskName;

    @Column(name = "note", length = 1000)
    @Lob
    private String note;

    @Column(name = "created_time")
    private LocalDateTime createdTime;

    @Column(name = "start_date", nullable = false)
    @NotNull(message = "Start date must not be null")
    private LocalDate startDate;

    @Column(name = "due_date", nullable = false)
    @NotNull(message = "Due date must not be null")
    private LocalDate dueDate;

    @Enumerated(EnumType.STRING)
    @Column(name = "task_type", nullable = false)
    @NotNull(message = "Task type must not be null")
    private TaskType taskType;

    // ===== EVM =====
    @Column(name = "planned_value")
    @PositiveOrZero(message = "Planned value must be >= 0")
    private Double plannedValue;

    @Enumerated(EnumType.STRING)
    @Column(name = "task_status", nullable = false)
    @NotNull(message = "Task status must not be null")
    private TaskStatus taskStatus;

    @Column(name = "Progress")
    private Double progress;

    @Column(name = "Ev")
    private Double ev;

    // ===== Quantity-based =====
    @Column(name = "planned_quantity")
    @PositiveOrZero(message = "Planned quantity must be >= 0")
    private Double plannedQuantity;

    // ===== Productivity =====
    @OneToOne(mappedBy = "planTask")
    private ProductivityConfig productivityConfig;

    @Column(name = "productivity_snapshot")
    @Positive(message = "Productivity must be > 0")
    private Double productivitySnapshot;

    @Column(name = "working_hours_snapshot")
    @PositiveOrZero(message = "Working hours must be >= 0")
    private Double workingHoursSnapshot;

    // ===== Relation =====
    @OneToMany(mappedBy = "task", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    @JsonIgnore
    private List<TaskExecution> executions;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "phase_id", nullable = false)
    @NotNull(message = "Phase must not be null")
    @JsonIgnore
    private PlanPhase planPhase;

    @OneToMany(mappedBy = "task", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    @JsonIgnore
    private List<TaskAssignee> taskAssignees;
}
