package org.be.manager.application.dto.response.application;

import lombok.*;
import org.be.manager.shared.dto.response.UserResponse;
import org.be.manager.enums.ApplicationStatus;
import org.be.manager.enums.ApplicationType;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
@Data
public class ApplicationDto {
    private UUID id;
    private String title;
    private LocalDateTime createAt;
    private ApplicationType applicationType;
    private ApplicationStatus applicationStatus;
    private boolean canUserApprove;
    private UserResponse createBy;
    private List<ApprovalResponse> approval;
}
