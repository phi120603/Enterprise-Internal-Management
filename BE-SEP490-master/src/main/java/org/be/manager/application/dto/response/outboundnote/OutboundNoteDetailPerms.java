package org.be.manager.application.dto.response.outboundnote;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class OutboundNoteDetailPerms {
    private boolean canReview;
    private boolean canUpdate;
}
