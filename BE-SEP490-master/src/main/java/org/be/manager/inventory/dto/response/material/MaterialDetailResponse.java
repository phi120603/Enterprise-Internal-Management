package org.be.manager.inventory.dto.response.material;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

// UNUSED - This feature is not in use
@Data
@NoArgsConstructor
@AllArgsConstructor
public class MaterialDetailResponse {
    private MaterialDetailDto material;
    private MaterialDetailPerms perms;
}
