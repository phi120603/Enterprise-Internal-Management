package org.be.manager.bod.dto.response.partner;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PartnerTablePerms {
    private boolean canViewDetail;
    private boolean canCreate;
    private boolean canUpdate;
}
