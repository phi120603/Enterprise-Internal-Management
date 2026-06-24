package org.be.manager.application.dto.response.softgrn;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.enums.ApplicationStatus;

import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class SoftGrnSummaryDto {
    private UUID softGrnId;
    private String softGrnTitle;
    private ApplicationStatus softGrnStatus;

    private boolean isQcCreated;
    private boolean isQcApproved;
    private boolean isRoCreated;
    private boolean isHardGrnCreated;
}
