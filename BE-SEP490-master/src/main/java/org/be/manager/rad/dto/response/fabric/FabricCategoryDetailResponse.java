package org.be.manager.rad.dto.response.fabric;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@AllArgsConstructor
@NoArgsConstructor
@Data
public class FabricCategoryDetailResponse {
    private FabricCategoryDetailDto fabricCategory;
    private FabricCategoryDetailPerms perms;
}
