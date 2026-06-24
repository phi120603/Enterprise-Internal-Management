package org.be.manager.inventory.dto.response.product;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

// UNUSED - This feature is not in use
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProductTableResponse {
    private List<ProductDto> products;
    private ProductTablePerms perms;
}
