package org.be.manager.application.dto.response.outboundnote;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class OutboundNoteQcDto {
    private UUID qcId;
    private String qcTitle;
    private OutboundNoteSoftGrnDto softGrn;
}
