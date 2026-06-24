package org.be.manager.plan.dto.response.plan;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.enums.PlanStatus;
import org.be.manager.enums.PlanType;
import org.be.manager.shared.dto.response.UserResponse;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class PlanDetailDto {
    private UUID id;
    private UUID designPlanId;
    private String planName;
    private PlanType planType;
    private Double progress;
    private Double spi;
    private Double ev;
    private Double pv;
    private Double pvAtDate;
    private PlanStatus planStatus;
    private String planDescription;
    private LocalDateTime createdTime;
    private LocalDateTime updatedTime;
    private LocalDate startDate;
    private LocalDate dueDate;
    private Integer budget;
    private UserResponse creator;
    private PlanProjectResponse project;
    private List<PlanDrawingResponse> drawings;
    private List<PlanPhaseResponse> phases;
}
