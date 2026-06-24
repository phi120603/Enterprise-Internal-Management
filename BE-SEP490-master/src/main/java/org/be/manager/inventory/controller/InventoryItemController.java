package org.be.manager.inventory.controller;

import lombok.RequiredArgsConstructor;
import org.be.manager.constant.ApiConstant;
import org.be.manager.constant.BaseResponse;
import org.be.manager.inventory.dto.request.item.UpdateItemRequest;
import org.be.manager.inventory.dto.response.WeightedAverageBackfillResponse;
import org.be.manager.inventory.dto.response.item.ItemDetailResponse;
import org.be.manager.inventory.dto.response.item.ItemTableResponse;
import org.be.manager.inventory.dto.response.item.ItemUpdateContextResponse;
import org.be.manager.inventory.service.interfaces.item.IItemService;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import jakarta.validation.Valid;

import java.util.UUID;

@RestController
@RequiredArgsConstructor
@RequestMapping({ApiConstant.Inventory.INVENTORY, ApiConstant.Inventory.INVENTORY_ALT})
public class InventoryItemController {

        private final IItemService inventoryItemListService;

    @GetMapping(ApiConstant.Inventory.ALL_ITEM)
    public ResponseEntity<BaseResponse<ItemTableResponse>> allItems(
            @RequestParam(required = false) Integer page,
            @RequestParam(required = false) Integer pageSize,
            @RequestParam(required = false) String name,
            @RequestParam(required = false) String warehouseId,
            @RequestParam(required = false) String itemCategory,
            @RequestParam(required = false) String sortField,
            @RequestParam(required = false) String sortDirection,
            @RequestParam(required = false, defaultValue = "false") Boolean includeHidden) {
        return ResponseEntity.ok(
                BaseResponse.success(
                        inventoryItemListService.list(
                                page,
                                pageSize,
                                name,
                                warehouseId,
                                itemCategory,
                                sortField,
                                sortDirection,
                                includeHidden)));
    }

    @GetMapping(ApiConstant.Inventory.ITEM_BY_ID)
    public ResponseEntity<BaseResponse<ItemDetailResponse>> itemDetail(
            @PathVariable("id") UUID id,
            @RequestParam(required = false) UUID warehouseId) {
        return ResponseEntity.ok(
                BaseResponse.success(inventoryItemListService.getItemDetail(id, warehouseId)));
    }

    @PostMapping(ApiConstant.Inventory.BACKFILL_WEIGHTED_AVERAGE)
    public ResponseEntity<BaseResponse<WeightedAverageBackfillResponse>> backfillWeightedAverage(
            @RequestParam(defaultValue = "false") boolean overwrite) {
        return ResponseEntity.ok(
                BaseResponse.success(inventoryItemListService.backfillWeightedAverage(overwrite)));
    }

        @GetMapping(ApiConstant.Inventory.UPDATE_ITEM)
        public ResponseEntity<BaseResponse<ItemUpdateContextResponse>> getItemUpdateContext(@PathVariable("id") UUID id) {
                return ResponseEntity.ok(BaseResponse.success(inventoryItemListService.getItemUpdateContext(id)));
        }

        @PutMapping(value = ApiConstant.Inventory.UPDATE_ITEM, consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
        public ResponseEntity<BaseResponse<CreateUpdateResponse>> updateItemBasicInfo(
                        @PathVariable("id") UUID id,
                        @Valid @RequestPart("data") UpdateItemRequest request,
                        @RequestPart(value = "file", required = false) MultipartFile file) {
                return ResponseEntity.ok(
                                BaseResponse.success(inventoryItemListService.updateBasicInfo(id, request, file)));
        }
}
