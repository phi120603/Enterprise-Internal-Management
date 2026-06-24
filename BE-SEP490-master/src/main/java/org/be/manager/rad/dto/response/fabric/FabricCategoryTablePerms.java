package org.be.manager.rad.dto.response.fabric;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class FabricCategoryTablePerms {
    private boolean canViewFabricDetail;
    private boolean canCreateFabric;
}
