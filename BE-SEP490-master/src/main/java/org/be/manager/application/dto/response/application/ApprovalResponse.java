package org.be.manager.application.dto.response.application;

import lombok.*;
import org.be.manager.shared.dto.response.UserResponse;
import org.be.manager.enums.ApprovedStatus;

import java.util.Date;

@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
@Data
public class ApprovalResponse {
    private Integer stepNo;
    private Date approvedAt;
    private ApprovedStatus approvalStatus;
    private String comment;
    private UserResponse approvedBy;
}
