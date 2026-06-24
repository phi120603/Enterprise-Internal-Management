package org.be.manager.plan.dto.response.phase;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.enums.PhaseStatus;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class PhaseTableDto {
    private UUID id;
    private UUID planId;
    private String phaseName;
    private LocalDateTime createdTime;
    private LocalDate startDate;
    private LocalDate dueDate;
    private Double progress;
    private PhaseStatus phaseStatus;
}
