package org.be.manager.application.dto.response.softgrn;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SoftGrnTablePerms {
    private boolean canViewDetail;
    private boolean canCreate;

    private boolean enableCanUserApproveFilterAtStart;
    private boolean enableCreateByFilterAtStart;
}
