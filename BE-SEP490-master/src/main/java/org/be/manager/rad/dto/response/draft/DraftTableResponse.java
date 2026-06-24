package org.be.manager.rad.dto.response.draft;

import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@AllArgsConstructor
@NoArgsConstructor
@Data
public class DraftTableResponse {
    private List<DraftTableDto> draftList;
    private DraftTablePerms perms;
}
