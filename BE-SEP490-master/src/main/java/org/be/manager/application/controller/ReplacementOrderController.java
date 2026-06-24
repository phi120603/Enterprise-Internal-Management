package org.be.manager.application.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.be.manager.application.dto.request.application.ApprovalRequest;
import org.be.manager.application.dto.request.replacementorder.CreateReplacementOrderRequest;
import org.be.manager.application.dto.request.replacementorder.UpdateReplacementOrderRequest;
import org.be.manager.application.dto.response.replacementorder.ReplacementOrderCreateContextResponse;
import org.be.manager.application.dto.response.replacementorder.ReplacementOrderDetailResponse;
import org.be.manager.application.dto.response.replacementorder.ReplacementOrderTableResponse;
import org.be.manager.application.dto.response.replacementorder.ReplacementOrderUpdateContextResponse;
import org.be.manager.application.dto.response.softgrn.SoftGrnDetailResponse;
import org.be.manager.application.service.interfaces.replacementorder.IReplacementOrderService;
import org.be.manager.constant.ApiConstant;
import org.be.manager.constant.BaseResponse;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping(ApiConstant.Application.APPLICATION)
@RequiredArgsConstructor
public class ReplacementOrderController {

    private final IReplacementOrderService replacementOrderService;

    @GetMapping(ApiConstant.Application.ALL_REPLACEMENT_ORDER)
    public ResponseEntity<BaseResponse<ReplacementOrderTableResponse>> allReplacementOrder(
            @RequestParam(required = false) String title) {
        return ResponseEntity.ok(BaseResponse.success(replacementOrderService.listAll(title)));
    }

    @GetMapping(ApiConstant.Application.CREATE_REPLACEMENT_ORDER)
    public ResponseEntity<BaseResponse<ReplacementOrderCreateContextResponse>> getReplacementOrderCreateContext() {
        return ResponseEntity.ok(
                BaseResponse.success(replacementOrderService.getReplacementOrderCreateContext()));
    }

    @GetMapping(ApiConstant.Application.REPLACEMENT_ORDER_BY_ID)
    public ResponseEntity<BaseResponse<ReplacementOrderDetailResponse>> replacementOrderDetail(
            @PathVariable("id") UUID id) {
        return ResponseEntity.ok(BaseResponse.success(replacementOrderService.getById(id)));
    }

    @GetMapping(ApiConstant.Application.REPLACEMENT_ORDER_BY_APP_ID)
    public ResponseEntity<BaseResponse<ReplacementOrderDetailResponse>> viewDetailReplacementOrderByApplicationId(
            @PathVariable("id") UUID id) {
        return ResponseEntity.ok(
                BaseResponse.success(
                        replacementOrderService.viewDetailReplacementOrderByApplicationId(id)));
    }

    @PostMapping(ApiConstant.Application.CREATE_REPLACEMENT_ORDER)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> createReplacementOrder(
            @Valid @RequestBody CreateReplacementOrderRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(BaseResponse.success(replacementOrderService.create(request)));
    }

    @GetMapping(ApiConstant.Application.REPLACEMENT_ORDER_UPDATE_BY_ID)
    public ResponseEntity<BaseResponse<ReplacementOrderUpdateContextResponse>> getReplacementOrderUpdateContext(
            @PathVariable("id") UUID id) {
        return ResponseEntity.ok(BaseResponse.success(replacementOrderService.getReplacementOrderUpdateContext(id)));
    }

    @PutMapping(ApiConstant.Application.REPLACEMENT_ORDER_UPDATE_BY_ID)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> updateReplacementOrder(
            @PathVariable("id") UUID id,
            @Valid @RequestBody UpdateReplacementOrderRequest request) {
        return ResponseEntity.ok(BaseResponse.success(replacementOrderService.update(id, request)));
    }

    @PutMapping(ApiConstant.Application.REPLACEMENT_ORDER_APPROVE)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> approveReplacementOrder(
            @PathVariable("id") UUID id,
            @RequestBody ApprovalRequest request) {
        return ResponseEntity.ok(BaseResponse.success(replacementOrderService.approve(id, request.getComment())));
    }

    @PutMapping(ApiConstant.Application.REPLACEMENT_ORDER_REJECT)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> rejectReplacementOrder(
            @PathVariable("id") UUID id,
            @RequestBody ApprovalRequest request) {
        return ResponseEntity.ok(BaseResponse.success(replacementOrderService.reject(id, request.getComment())));
    }

    @GetMapping(ApiConstant.Application.CREATEREPLACEMENTORDER_SOFTGRN_DETAIL)
    public ResponseEntity<BaseResponse<SoftGrnDetailResponse>> getSoftGrnDetailForReplacementOrderCreate(
            @PathVariable("id") UUID id) {
        return ResponseEntity.ok(BaseResponse.success(replacementOrderService.getSoftGrnDetailForCreate(id)));
    }
}
