package org.be.manager.plan.dto.response.plan;

import lombok.*;
import org.be.manager.enums.PlanStatus;
import org.be.manager.enums.PlanType;
import org.be.manager.shared.dto.response.UserResponse;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class PlanTableDto {
    private UUID id;
    private String planName;
    private PlanType planType;
    private PlanStatus planStatus;
    private UUID designPlanId;
    private String planDescription;
    //private Double target;
    private Double progress;
    private Double spi;
    private Double ev;
    private Double pv;
    private Double pvAtDate;
    private LocalDateTime createdTime;
    private LocalDateTime updatedTime;
    private LocalDate startDate;
    private LocalDate dueDate;
    private Integer budget;
    private UserResponse creator;
    private PlanProjectResponse project;
}
