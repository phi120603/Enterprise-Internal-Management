package org.be.manager.rad.dto.response.drawing;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class DrawingDetailPerms {
    private boolean canUpdateDrawing;
    private boolean canCreateDrawing;
    private boolean canViewDraftDetail;
    private boolean canCreateDraft;
}
