package org.be.manager.inventory.dto.response.material;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

// UNUSED - This feature is not in use
@Data
@NoArgsConstructor
@AllArgsConstructor
public class MaterialTableResponse {
    private List<MaterialDto> materials;
    private MaterialTablePerms perms;
}
