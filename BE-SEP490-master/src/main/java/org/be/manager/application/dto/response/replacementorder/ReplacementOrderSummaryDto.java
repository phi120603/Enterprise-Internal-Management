package org.be.manager.application.dto.response.replacementorder;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.enums.ApplicationStatus;

import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class ReplacementOrderSummaryDto {
    private UUID replacementOrderId;
    private String replacementOrderTitle;
    private ApplicationStatus replacementOrderStatus;

    private boolean isSoftGrnCreated;
}
