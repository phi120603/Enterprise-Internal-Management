package org.be.manager.inventory.dto.response.product;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

// UNUSED - This feature is not in use
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProductDetailResponse {
    private ProductDetailDto product;
    private ProductDetailPerms perms;
}
