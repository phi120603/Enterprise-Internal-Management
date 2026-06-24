package org.be.manager.inventory.dto.response.item;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.shared.dto.response.PageListResponse;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ItemTableResponse {
    private PageListResponse<ItemTableDto> page;
    private ItemTablePerms perms;
}
