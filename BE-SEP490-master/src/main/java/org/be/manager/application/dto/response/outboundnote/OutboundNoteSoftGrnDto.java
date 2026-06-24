package org.be.manager.application.dto.response.outboundnote;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class OutboundNoteSoftGrnDto {
    private UUID softGrnId;
    private String softGrnTitle;
    private OutboundNoteRecordDto record;
}
