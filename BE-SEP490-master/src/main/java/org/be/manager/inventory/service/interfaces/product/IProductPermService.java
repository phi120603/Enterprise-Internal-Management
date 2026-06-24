package org.be.manager.inventory.service.interfaces.product;

import org.be.manager.inventory.dto.response.product.ProductDetailPerms;
import org.be.manager.inventory.dto.response.product.ProductTablePerms;

import java.util.UUID;

// UNUSED — This feature is not in use
public interface IProductPermService {

    void checkGetAll();

    void checkGetById(UUID id);

    ProductTablePerms buildProductTablePerms();

    ProductDetailPerms buildProductDetailPerms(UUID id);
}
