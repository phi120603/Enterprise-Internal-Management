package org.be.manager.application.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.be.manager.application.dto.request.application.ApprovalRequest;
import org.be.manager.constant.ApiConstant;
import org.be.manager.constant.BaseResponse;
import org.be.manager.application.dto.request.softgrn.CreateSoftGrnRequest;
import org.be.manager.application.dto.request.softgrn.UpdateSoftGrnRequest;
import org.be.manager.application.dto.response.softgrn.SoftGrnCreateContextResponse;
import org.be.manager.application.dto.response.softgrn.SoftGrnDetailResponse;
import org.be.manager.application.dto.response.softgrn.SoftGrnTableResponse;
import org.be.manager.application.dto.response.softgrn.SoftGrnUpdateContextResponse;
import org.be.manager.application.service.interfaces.softgrn.ISoftGrnService;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchDetailResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequiredArgsConstructor
@RequestMapping({ApiConstant.Inventory.INVENTORY, ApiConstant.Inventory.INVENTORY_ALT})
public class SoftGrnController {

    private final ISoftGrnService softGrnInventoryService;

    @GetMapping(ApiConstant.Inventory.ALL_SOFT_GRN)
    public ResponseEntity<BaseResponse<SoftGrnTableResponse>> allSoftGrn(
            @RequestParam(required = false) String title) {
        return ResponseEntity.ok(BaseResponse.success(softGrnInventoryService.listAll(title)));
    }

    @GetMapping(ApiConstant.Inventory.SOFT_GRN_BY_ID)
    public ResponseEntity<BaseResponse<SoftGrnDetailResponse>> softGrnDetail(
            @PathVariable("id") UUID id) {
        return ResponseEntity.ok(BaseResponse.success(softGrnInventoryService.getById(id)));
    }

    @GetMapping(ApiConstant.Inventory.SOFT_GRN_BY_APP_ID)
    public ResponseEntity<BaseResponse<SoftGrnDetailResponse>> viewDetailSoftGrnByApplicationId(
            @PathVariable("id") UUID id){

        return ResponseEntity.ok(
                BaseResponse.success(softGrnInventoryService.viewDetailSoftGrnByApplicationId(id))
        );
    }

    @GetMapping(ApiConstant.Inventory.CREATE_SOFT_GRN)
    public ResponseEntity<BaseResponse<SoftGrnCreateContextResponse>> getSoftGrnCreateContext() {
        return ResponseEntity.ok(BaseResponse.success(softGrnInventoryService.getSoftGrnCreateContext()));
    }

    @GetMapping(ApiConstant.Inventory.CREATE_SOFT_GRN_SKETCH_DETAIL)
    public ResponseEntity<BaseResponse<TechnicalSketchDetailResponse>> getSketchDetailForCreate(
            @PathVariable("id") UUID id) {
        return ResponseEntity.ok(BaseResponse.success(softGrnInventoryService.getSketchDetailForCreate(id)));
    }

    @PostMapping(ApiConstant.Inventory.CREATE_SOFT_GRN)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> createSoftGrn(
            @Valid @RequestBody CreateSoftGrnRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(BaseResponse.success(softGrnInventoryService.create(request)));
    }

    @GetMapping(ApiConstant.Inventory.SOFT_GRN_UPDATE_BY_ID)
    public ResponseEntity<BaseResponse<SoftGrnUpdateContextResponse>> getSoftGrnUpdateContext(
            @PathVariable("id") UUID id) {
        return ResponseEntity.ok(BaseResponse.success(softGrnInventoryService.getSoftGrnUpdateContext(id)));
    }

    @PutMapping(ApiConstant.Inventory.SOFT_GRN_UPDATE_BY_ID)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> updateSoftGrn(
            @PathVariable("id") UUID id,
            @Valid @RequestBody UpdateSoftGrnRequest request) {
        return ResponseEntity.ok(
                BaseResponse.success(softGrnInventoryService.update(id, request)));
    }

    @PutMapping(ApiConstant.Inventory.SOFT_GRN_APPROVE)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> approveSoftGrn(
            @PathVariable("id") UUID id,
            @RequestBody ApprovalRequest request) {
        return ResponseEntity.ok(BaseResponse.success(softGrnInventoryService.approve(id, request.getComment())));
    }

    @PutMapping(ApiConstant.Inventory.SOFT_GRN_REJECT)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> rejectSoftGrn(
            @PathVariable("id") UUID id,
            @RequestBody ApprovalRequest request) {
        return ResponseEntity.ok(BaseResponse.success(softGrnInventoryService.reject(id, request.getComment())));
    }
}