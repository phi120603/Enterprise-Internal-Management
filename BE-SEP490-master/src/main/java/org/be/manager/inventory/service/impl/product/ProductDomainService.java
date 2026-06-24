package org.be.manager.inventory.service.impl.product;

import lombok.RequiredArgsConstructor;
import org.be.manager.inventory.dto.response.product.ProductDetailDto;
import org.be.manager.inventory.dto.response.product.ProductDto;
import org.be.manager.inventory.repository.WarehouseRepository;
import org.be.manager.inventory.service.interfaces.product.IProductDomainService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

// UNUSED — This feature is not in use
@Service
@RequiredArgsConstructor
public class ProductDomainService implements IProductDomainService {

    @Autowired
    private WarehouseRepository warehouseRepository;

    @Override
    public List<ProductDto> getAllProducts() {
        return warehouseRepository.getAllProducts();
    }

    @Override
    public ProductDetailDto getProductById(UUID id) {
        if (id == null) {
            throw new IllegalArgumentException("Id không được null");
        }

        ProductDetailDto result = warehouseRepository.getProductById(id);

        if (result == null) {
            throw new RuntimeException("Không tìm thấy nguyên liệu với id = " + id);
        }

        return result;
    }
}
