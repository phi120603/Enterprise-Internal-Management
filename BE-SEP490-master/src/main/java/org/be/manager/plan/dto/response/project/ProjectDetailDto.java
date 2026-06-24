package org.be.manager.plan.dto.response.project;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.plan.dto.response.plan.PlanTableDto;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class ProjectDetailDto {
    private UUID id;
    private String projectName;
    private LocalDateTime createdTime;
    private String description;
    private List<PlanTableDto> plans;
}
