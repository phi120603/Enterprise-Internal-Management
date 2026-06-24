package org.be.manager.rad.dto.response.draft;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class DraftDetailPerms {
    private boolean canUpdateDraft;
    private boolean canCreateDraft;
    private boolean canViewTechnicalSketchDetail;
    private boolean canCreateTechnicalSketch;
}
