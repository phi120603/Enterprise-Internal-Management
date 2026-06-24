package org.be.manager.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Entity
@Table(name = "task_execution")
public class TaskExecution extends BaseEntity{
    private String executionName;
    private Double progress;
    private LocalDateTime createdTime;
    private LocalDate startDate;
    private LocalDate dueDate;

    @Lob
    private String note;

    @ManyToOne
    @JoinColumn(name = "task_id")
    @JsonIgnore
    private PlanTask task;

    @ManyToOne
    @JoinColumn(name = "assignee_id")
    @JsonIgnore
    private Users assignee;
}
