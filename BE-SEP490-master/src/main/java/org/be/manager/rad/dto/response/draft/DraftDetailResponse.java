package org.be.manager.rad.dto.response.draft;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@AllArgsConstructor
@NoArgsConstructor
@Data
public class DraftDetailResponse {
    private DraftDetailDto draft;
    private DraftDetailPerms perms;
}
