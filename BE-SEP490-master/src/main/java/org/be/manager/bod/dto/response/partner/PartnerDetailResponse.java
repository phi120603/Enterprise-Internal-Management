package org.be.manager.bod.dto.response.partner;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PartnerDetailResponse {
    private PartnerDetailDto data;
    private PartnerDetailPerms perms;
}
