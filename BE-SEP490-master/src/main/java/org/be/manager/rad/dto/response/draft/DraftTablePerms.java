package org.be.manager.rad.dto.response.draft;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class DraftTablePerms {
    private boolean canViewDraftDetail;
    private boolean canCreateDraft;
}
