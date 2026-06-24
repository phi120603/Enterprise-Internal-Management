package org.be.manager.application.dto.response.hardgrn;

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
public class HardGrnDetailDto {
    private UUID id;
    private String title;
    private String createdAt;
    private UserResponse createdBy;
    private HardGrnQcDto qc;
    private List<HardGrnSoftItemDto> items;
    private ApplicationDto application;
    private List<HardGrnOutboundNoteDto> outboundNotes;
}
