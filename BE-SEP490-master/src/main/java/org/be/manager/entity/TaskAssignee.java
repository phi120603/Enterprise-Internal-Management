package org.be.manager.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Entity
@Table(name = "Task_Assignee")
public class TaskAssignee extends BaseEntity {
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Task_Id", nullable = false)
    @JsonIgnore
    private PlanTask task;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Assignee_Id", nullable = false)
    @JsonIgnore
    private Users assignee;
}
