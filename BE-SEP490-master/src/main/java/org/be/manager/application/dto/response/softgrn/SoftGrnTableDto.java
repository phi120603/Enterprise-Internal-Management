package org.be.manager.application.dto.response.softgrn;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.application.dto.response.application.ApplicationDto;
import org.be.manager.shared.dto.response.UserResponse;

import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SoftGrnTableDto {
    private UUID id;
    private String title;
    private String createdAt;
    private UserResponse createdBy;
    private SoftGrnRecordDto record;
    private ApplicationDto application;
    private boolean isQcCreated;
    private boolean isQcApproved;
    private boolean isRoCreated;
    private boolean isHardGrnCreated;
}
