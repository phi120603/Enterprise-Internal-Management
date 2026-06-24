package org.be.manager.application.dto.response.outboundnote;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class OutboundNoteTableResponse {
    private List<OutboundNoteTableDto> outboundNoteList;
    private OutboundNoteTablePerms perms;
}
