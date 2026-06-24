package org.be.manager.application.dto.response.outboundnote;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class OutboundNoteRecordDto {
    private UUID recordId;
    private String recordTitle;
    private String itemCategory;
    private OutboundNoteSketchDto sketch;
    private OutboundNoteVendorDto vendor;
}
