package org.be.manager.inventory.service.impl.product;

import lombok.RequiredArgsConstructor;
import org.be.manager.inventory.dto.response.product.ProductDetailPerms;
import org.be.manager.inventory.dto.response.product.ProductTablePerms;
import org.be.manager.inventory.service.interfaces.product.IProductPermService;
import org.springframework.stereotype.Service;

import java.util.UUID;

// UNUSED — This feature is not in use
@Service
@RequiredArgsConstructor
public class ProductPermService implements IProductPermService {

    @Override
    public void checkGetAll() {
    }

    @Override
    public void checkGetById(UUID id) {
    }

    @Override
    public ProductTablePerms buildProductTablePerms() {
        return new ProductTablePerms(true);
    }

    @Override
    public ProductDetailPerms buildProductDetailPerms(UUID id) {
        return new ProductDetailPerms(true);
    }
}
