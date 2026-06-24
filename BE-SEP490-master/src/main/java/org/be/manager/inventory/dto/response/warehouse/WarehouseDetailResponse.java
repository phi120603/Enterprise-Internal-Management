package org.be.manager.inventory.dto.response.warehouse;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class WarehouseDetailResponse {
    private WarehouseDetailDto warehouse;
    private WarehouseDetailPerms perms;
}
