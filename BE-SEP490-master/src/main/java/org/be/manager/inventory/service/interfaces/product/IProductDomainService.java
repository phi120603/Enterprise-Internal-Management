package org.be.manager.inventory.service.interfaces.product;

import org.be.manager.inventory.dto.response.product.ProductDetailDto;
import org.be.manager.inventory.dto.response.product.ProductDto;

import java.util.List;
import java.util.UUID;

// UNUSED — This feature is not in use
public interface IProductDomainService {

    List<ProductDto> getAllProducts();

    ProductDetailDto getProductById(UUID id);
}
