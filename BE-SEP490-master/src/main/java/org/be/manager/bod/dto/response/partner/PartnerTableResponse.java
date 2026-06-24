package org.be.manager.bod.dto.response.partner;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.shared.dto.response.PageListResponse;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PartnerTableResponse {
    private PageListResponse<PartnerTableDto> page;
    private PartnerTablePerms perms;
}
