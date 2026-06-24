package org.be.manager.inventory.controller;

import lombok.RequiredArgsConstructor;
import org.be.manager.constant.ApiConstant;
import org.be.manager.constant.BaseResponse;
import org.be.manager.inventory.dto.response.material.MaterialDetailResponse;
import org.be.manager.inventory.dto.response.material.MaterialTableResponse;
import org.be.manager.inventory.service.interfaces.material.IMaterialService;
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
@RequestMapping(ApiConstant.MaterialInventories.MATERIAL_INVENTORY)
public class InventoryMaterialController {
    private final IMaterialService materialServiceImpl;

    @GetMapping(ApiConstant.MaterialInventories.ALL_MATERIAL_INVENTORY)
    public ResponseEntity<BaseResponse<MaterialTableResponse>> getAllMaterials() {
        try{
            return ResponseEntity.ok(
                    BaseResponse.success(
                            materialServiceImpl.getMaterials())
            );
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(BaseResponse.error(e.getMessage(), 500));
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<BaseResponse<MaterialDetailResponse>> viewMaterial(@PathVariable UUID id) {

        return ResponseEntity.ok(
                BaseResponse.success(
                        materialServiceImpl.getMaterialById(id)
                )
        );
    }
}
