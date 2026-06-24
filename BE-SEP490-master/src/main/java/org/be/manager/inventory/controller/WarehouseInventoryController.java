package org.be.manager.inventory.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.be.manager.constant.ApiConstant;
import org.be.manager.constant.BaseResponse;
import org.be.manager.inventory.dto.request.warehouse.CreateWarehouseRequest;
import org.be.manager.inventory.dto.request.warehouse.UpdateWarehouseRequest;
import org.be.manager.inventory.dto.response.warehouse.WarehouseDetailResponse;
import org.be.manager.inventory.dto.response.warehouse.WarehouseTableResponse;
import org.be.manager.inventory.dto.response.warehouse.WarehouseUpdateContextResponse;
import org.be.manager.inventory.service.interfaces.warehouse.IWarehouseService;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequiredArgsConstructor
@RequestMapping({ApiConstant.Inventory.INVENTORY, ApiConstant.Inventory.INVENTORY_ALT})
public class WarehouseInventoryController {

    private final IWarehouseService warehouseInventoryService;

    @GetMapping(ApiConstant.Inventory.ALL_WAREHOUSE)
    public ResponseEntity<BaseResponse<WarehouseTableResponse>> allWarehouses(
            @RequestParam(required = false) String name,
            @RequestParam(required = false) Integer page,
            @RequestParam(required = false) Integer pageSize,
            @RequestParam(required = false) String sortField,
            @RequestParam(required = false) String sortDirection) {
        return ResponseEntity.ok(
                BaseResponse.success(
                        warehouseInventoryService.listAll(
                                name, page, pageSize, sortField, sortDirection)));
    }

    @GetMapping(ApiConstant.Inventory.WAREHOUSE_BY_ID)
    public ResponseEntity<BaseResponse<WarehouseDetailResponse>> warehouseDetail(
            @PathVariable("id") UUID id) {
        return ResponseEntity.ok(BaseResponse.success(warehouseInventoryService.getById(id)));
    }

    @PostMapping(ApiConstant.Inventory.CREATE_WAREHOUSE)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> createWarehouse(
            @Valid @RequestBody CreateWarehouseRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(BaseResponse.success(warehouseInventoryService.create(request)));
    }

    @GetMapping(ApiConstant.Inventory.CREATE_WAREHOUSE)
    public ResponseEntity<BaseResponse<Void>> getWarehouseCreateContext() {
        return ResponseEntity.ok(BaseResponse.success(warehouseInventoryService.getWarehouseCreateContext()));
    }

    @GetMapping(ApiConstant.Inventory.UPDATE_WAREHOUSE)
    public ResponseEntity<BaseResponse<WarehouseUpdateContextResponse>> getWarehouseUpdateContext(@PathVariable("id") UUID id) {
        return ResponseEntity.ok(BaseResponse.success(warehouseInventoryService.getWarehouseUpdateContext(id)));
    }

    @PutMapping(ApiConstant.Inventory.UPDATE_WAREHOUSE)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> updateWarehouse(
            @PathVariable("id") UUID id, @Valid @RequestBody UpdateWarehouseRequest request) {
        return ResponseEntity.ok(BaseResponse.success(warehouseInventoryService.update(id, request)));
    }
}
