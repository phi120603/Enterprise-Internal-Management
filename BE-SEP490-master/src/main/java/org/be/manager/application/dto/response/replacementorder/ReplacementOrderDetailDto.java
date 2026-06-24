package org.be.manager.application.dto.response.replacementorder;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.application.dto.response.softgrn.SoftGrnItemDto;
import org.be.manager.application.dto.response.application.ApplicationDto;
import org.be.manager.shared.dto.response.UserResponse;

import java.util.List;
import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ReplacementOrderDetailDto {
    private UUID id;
    private String title;
    private String createdAt;
    private UserResponse createdBy;
    private ReplacementOrderQcDto qc;
    private List<SoftGrnItemDto> items;
    private ApplicationDto application;
    private List<ReplacementOrderOutboundNoteDto> outboundNotes;
}
