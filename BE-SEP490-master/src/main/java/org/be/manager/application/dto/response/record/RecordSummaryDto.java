package org.be.manager.application.dto.response.record;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.enums.ApplicationStatus;

import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class RecordSummaryDto {
    private UUID recordId;
    private String recordTitle;
    private ApplicationStatus recordStatus;

    private boolean isSoftGrnCreated;
}
