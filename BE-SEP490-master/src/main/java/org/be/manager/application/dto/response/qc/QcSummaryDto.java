package org.be.manager.application.dto.response.qc;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.enums.ApplicationStatus;

import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class QcSummaryDto {
    private UUID qcId;
    private String qcTitle;
    private ApplicationStatus qcStatus;
}
