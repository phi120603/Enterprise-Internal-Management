package org.be.manager.inventory.service.interfaces.product;

import org.be.manager.inventory.dto.response.product.ProductDetailResponse;
import org.be.manager.inventory.dto.response.product.ProductTableResponse;

import java.util.UUID;

// UNUSED — This feature is not in use
public interface IProductService {

    ProductTableResponse getAllProducts();

    ProductDetailResponse getProductById(UUID id);
}
