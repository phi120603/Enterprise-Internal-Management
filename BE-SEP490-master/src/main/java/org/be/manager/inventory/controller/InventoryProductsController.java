package org.be.manager.inventory.controller;

import lombok.RequiredArgsConstructor;
import org.be.manager.constant.ApiConstant;
import org.be.manager.constant.BaseResponse;
import org.be.manager.inventory.dto.response.product.ProductDetailResponse;
import org.be.manager.inventory.dto.response.product.ProductTableResponse;
import org.be.manager.inventory.service.interfaces.product.IProductService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

// UNUSED — This feature is not in use
@RestController
@RequiredArgsConstructor
@RequestMapping(ApiConstant.ProductsInventories.PRODUCTS_INVENTORY)
public class InventoryProductsController {
    private final IProductService productService;

    @GetMapping(ApiConstant.ProductsInventories.ALL_PRODUCTS_INVENTORY)
    public ResponseEntity<BaseResponse<ProductTableResponse>> getAllMaterials() {
        try{
            return ResponseEntity.ok(
                    BaseResponse.success(
                            productService.getAllProducts()
                    )
            );
        } catch(Exception e){
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(BaseResponse.error(e.getMessage(), 500));
        }
    }
    @GetMapping("/{id}")
    public ResponseEntity<BaseResponse<ProductDetailResponse>> viewMaterial(@PathVariable UUID id) {

        return ResponseEntity.ok(
                BaseResponse.success(
                        productService.getProductById(id)
                )
        );
    }
}
