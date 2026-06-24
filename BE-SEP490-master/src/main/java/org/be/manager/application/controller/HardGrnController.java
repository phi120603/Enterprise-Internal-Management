package org.be.manager.application.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.be.manager.application.dto.request.application.ApprovalRequest;
import org.be.manager.application.dto.request.hardgrn.CreateHardGrnRequest;
import org.be.manager.application.dto.request.hardgrn.UpdateHardGrnRequest;
import org.be.manager.application.dto.response.hardgrn.HardGrnCreateContextResponse;
import org.be.manager.application.dto.response.hardgrn.HardGrnDetailResponse;
import org.be.manager.application.dto.response.hardgrn.HardGrnTableResponse;
import org.be.manager.application.dto.response.hardgrn.HardGrnUpdateContextResponse;
import org.be.manager.application.dto.response.softgrn.SoftGrnDetailResponse;
import org.be.manager.application.service.interfaces.hardgrn.IHardGrnService;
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
public class HardGrnController {

    private final IHardGrnService hardGrnService;

    @GetMapping(ApiConstant.Application.ALL_HARD_GRN)
    public ResponseEntity<BaseResponse<HardGrnTableResponse>> allHardGrn(
            @RequestParam(required = false) String title) {
        return ResponseEntity.ok(BaseResponse.success(hardGrnService.listAll(title)));
    }

    @GetMapping(ApiConstant.Application.CREATE_HARD_GRN)
    public ResponseEntity<BaseResponse<HardGrnCreateContextResponse>> getHardGrnCreateContext() {
        return ResponseEntity.ok(BaseResponse.success(hardGrnService.getHardGrnCreateContext()));
    }

    @GetMapping(ApiConstant.Application.HARD_GRN_BY_ID)
    public ResponseEntity<BaseResponse<HardGrnDetailResponse>> hardGrnDetail(
            @PathVariable("id") UUID id) {
        return ResponseEntity.ok(BaseResponse.success(hardGrnService.getById(id)));
    }

    @GetMapping(ApiConstant.Application.HARD_GRN_BY_APP_ID)
    public ResponseEntity<BaseResponse<HardGrnDetailResponse>> viewDetailHardGrnByApplicationId(
            @PathVariable("id") UUID id) {
        return ResponseEntity.ok(
                BaseResponse.success(hardGrnService.viewDetailHardGrnByApplicationId(id)));
    }

    /** Body giống đơn sản xuất bù: {@code title}, {@code softGrnId}. */
    @PostMapping(ApiConstant.Application.CREATE_HARD_GRN)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> createHardGrn(
            @Valid @RequestBody CreateHardGrnRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(BaseResponse.success(hardGrnService.create(request)));
    }

    @GetMapping(ApiConstant.Application.HARD_GRN_UPDATE_BY_ID)
    public ResponseEntity<BaseResponse<HardGrnUpdateContextResponse>> getHardGrnUpdateContext(
            @PathVariable("id") UUID id) {
        return ResponseEntity.ok(BaseResponse.success(hardGrnService.getHardGrnUpdateContext(id)));
    }

    @PutMapping(ApiConstant.Application.HARD_GRN_UPDATE_BY_ID)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> updateHardGrn(
            @PathVariable("id") UUID id,
            @Valid @RequestBody UpdateHardGrnRequest request) {
        return ResponseEntity.ok(BaseResponse.success(hardGrnService.update(id, request)));
    }

    @PutMapping(ApiConstant.Application.HARD_GRN_APPROVE)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> approveHardGrn(
            @PathVariable("id") UUID id,
            @RequestBody ApprovalRequest request) {
        return ResponseEntity.ok(BaseResponse.success(hardGrnService.approve(id, request.getComment())));
    }

    @PutMapping(ApiConstant.Application.HARD_GRN_REJECT)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> rejectHardGrn(
            @PathVariable("id") UUID id,
            @RequestBody ApprovalRequest request) {
        return ResponseEntity.ok(BaseResponse.success(hardGrnService.reject(id, request.getComment())));
    }

    @GetMapping(ApiConstant.Application.CREATEHARDGRN_SOFTGRN_DETAIL)
    public ResponseEntity<BaseResponse<SoftGrnDetailResponse>> getSoftGrnDetailForHardGrnCreate(
            @PathVariable("id") UUID id) {
        return ResponseEntity.ok(BaseResponse.success(hardGrnService.getSoftGrnDetailForCreate(id)));
    }
}
