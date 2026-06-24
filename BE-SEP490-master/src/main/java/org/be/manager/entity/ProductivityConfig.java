package org.be.manager.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.*;
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
@Entity
@Table(name = "productivity_config")
public class ProductivityConfig extends BaseEntity {
    @Column(name = "productivity", nullable = false)
    @NotNull(message = "Productivity must not be null")
    @Positive(message = "Productivity must be greater than 0")
    private Double productivity;

    @Column(name = "unit", nullable = false, length = 50)
    @NotBlank(message = "Unit must not be blank")
    private String unit;

    @Column(name = "working_hours_per_day", nullable = false)
    @NotNull(message = "Working hours per day must not be null")
    @Positive(message = "Working hours must be greater than 0")
    private Double workingHoursPerDay = 8.0;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "plan_task_id")
    private PlanTask planTask;
}
