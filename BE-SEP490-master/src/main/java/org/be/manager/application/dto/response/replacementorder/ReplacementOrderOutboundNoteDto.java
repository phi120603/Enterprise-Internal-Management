package org.be.manager.application.dto.response.replacementorder;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.enums.ApplicationStatus;
import org.be.manager.shared.dto.response.UserResponse;

import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ReplacementOrderOutboundNoteDto {
    private UUID outboundNoteId;
    private String outboundNoteTitle;
    private String createdAt;
    private UserResponse createdBy;
    private ApplicationStatus applicationStatus;
}
