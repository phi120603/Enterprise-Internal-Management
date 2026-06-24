package org.be.manager.inventory.service.impl.product;

import lombok.RequiredArgsConstructor;
import org.be.manager.inventory.dto.response.product.ProductDetailDto;
import org.be.manager.inventory.dto.response.product.ProductDto;
import org.be.manager.inventory.dto.response.product.ProductDetailResponse;
import org.be.manager.inventory.dto.response.product.ProductTableResponse;
import org.be.manager.inventory.service.interfaces.product.IProductDomainService;
import org.be.manager.inventory.service.interfaces.product.IProductPermService;
import org.be.manager.inventory.service.interfaces.product.IProductService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

// UNUSED — This feature is not in use
@Service
@RequiredArgsConstructor
public class ProductService implements IProductService {

    private final IProductDomainService productDomainService;
    private final IProductPermService productPermService;

    @Override
    public ProductTableResponse getAllProducts() {
        productPermService.checkGetAll();
        List<ProductDto> products = productDomainService.getAllProducts();
        return new ProductTableResponse(products, productPermService.buildProductTablePerms());
    }

    @Override
    public ProductDetailResponse getProductById(UUID id) {
        productPermService.checkGetById(id);
        ProductDetailDto product = productDomainService.getProductById(id);
        return new ProductDetailResponse(product, productPermService.buildProductDetailPerms(id));
    }
}
