package org.be.manager.application.dto.response.outboundnote;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class OutboundNoteHardGrnDto {
    private UUID hardGrnId;
    private String hardGrnTitle;
    private OutboundNoteQcDto qc;
}
