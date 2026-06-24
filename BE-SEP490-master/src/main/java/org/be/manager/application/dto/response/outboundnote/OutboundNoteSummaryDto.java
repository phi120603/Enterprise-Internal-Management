package org.be.manager.application.dto.response.outboundnote;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.enums.ApplicationStatus;
import org.be.manager.enums.ItemCategory;

import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class OutboundNoteSummaryDto {
    private UUID outboundNoteId;
    private String outboundNoteTitle;
    private ApplicationStatus outboundNoteStatus;
    private ItemCategory outboundNoteCategory;

    private boolean isRecordCreated;
}
