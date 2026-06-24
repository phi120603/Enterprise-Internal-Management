package org.be.manager.application.dto.response.outboundnote;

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
public class OutboundNoteDetailDto {
    private UUID id;
    private String title;
    private String createdAt;
    private UserResponse createdBy;
    private ApplicationDto application;
    private String itemCategory;
    private String note;
    private OutboundNoteHardGrnDto hardGrn;
    private OutboundNoteQcDto qc;
    private List<OutboundNoteItemDto> items;
}
