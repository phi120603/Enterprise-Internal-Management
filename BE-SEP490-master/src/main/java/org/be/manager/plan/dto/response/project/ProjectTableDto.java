package org.be.manager.plan.dto.response.project;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class ProjectTableDto {
    private UUID id;
    private String projectName;
    private LocalDateTime createdTime;
    private String description;
    private int planCount;
}
