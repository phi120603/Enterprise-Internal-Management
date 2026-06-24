package org.be.manager.application.dto.response.hardgrn;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class HardGrnTablePerms {
    private boolean canViewDetail;
    private boolean canCreate;

    private boolean enableCanUserApproveFilterAtStart;
    private boolean enableCreateByFilterAtStart;
}
