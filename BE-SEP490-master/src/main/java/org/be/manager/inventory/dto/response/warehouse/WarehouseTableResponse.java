package org.be.manager.inventory.dto.response.warehouse;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.shared.dto.response.PageListResponse;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class WarehouseTableResponse {
    private PageListResponse<WarehouseTableDto> page;
    private WarehouseTablePerms perms;
}
