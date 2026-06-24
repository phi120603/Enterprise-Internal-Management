package org.be.manager.application.dto.response.hardgrn;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.enums.ApplicationStatus;

import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class HardGrnSummaryDto {
    private UUID hardGrnId;
    private String hardGrnTitle;
    private ApplicationStatus hardGrnStatus;
}
