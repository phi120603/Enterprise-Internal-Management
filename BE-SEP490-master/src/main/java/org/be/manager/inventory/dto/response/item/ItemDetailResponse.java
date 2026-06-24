package org.be.manager.inventory.dto.response.item;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ItemDetailResponse {
    private ItemDetailDto item;
    private ItemDetailPerms perms;
}
