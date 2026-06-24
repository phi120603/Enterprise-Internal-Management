package org.be.manager.application.dto.response.replacementorder;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.application.dto.response.application.ApplicationDto;
import org.be.manager.shared.dto.response.UserResponse;

import java.util.List;
import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ReplacementOrderTableDto {
    private UUID id;
    private String title;
    private String createdAt;
    private UserResponse createdBy;
    private ReplacementOrderQcDto qc;
    private ApplicationDto application;
    private List<ReplacementOrderOutboundNoteDto> outboundNotes;
    private boolean isSoftGrnCreated;
}
