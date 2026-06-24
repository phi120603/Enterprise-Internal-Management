package org.be.manager.application.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.be.manager.application.dto.request.application.ApprovalRequest;
import org.be.manager.application.dto.request.qc.CreateQcRequest;
import org.be.manager.application.dto.request.qc.UpdateQcRequest;
import org.be.manager.application.dto.response.qc.QcCreateContextResponse;
import org.be.manager.application.dto.response.qc.QcDetailResponse;
import org.be.manager.application.dto.response.qc.QcTableResponse;
import org.be.manager.application.dto.response.qc.QcUpdateContextResponse;
import org.be.manager.application.dto.response.softgrn.SoftGrnDetailResponse;
import org.be.manager.application.service.interfaces.qc.IQcApplicationApiService;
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
public class QcController {

    private final IQcApplicationApiService qcApplicationApiService;

    @GetMapping(ApiConstant.Application.ALL_QC_REL)
    public ResponseEntity<BaseResponse<QcTableResponse>> allQC(
            @RequestParam(required = false) String title,
            @RequestParam(required = false) Integer page,
            @RequestParam(required = false) Integer pageSize,
            @RequestParam(required = false) String sortField,
            @RequestParam(required = false) String sortDirection) {
        return ResponseEntity.ok(
                BaseResponse.success(
                        qcApplicationApiService.list(title, page, pageSize, sortField, sortDirection)));
    }

    @GetMapping(ApiConstant.Application.QC_BY_ID)
    public ResponseEntity<BaseResponse<QcDetailResponse>> viewDetailQC(
            @PathVariable("id") UUID id) {
        return ResponseEntity.ok(BaseResponse.success(qcApplicationApiService.getDetail(id)));
    }

    @GetMapping(ApiConstant.Application.QC_BY_APP_ID)
    public ResponseEntity<BaseResponse<QcDetailResponse>> viewDetailQCByApplicationId(
            @PathVariable("id") UUID id) {
        return ResponseEntity.ok(
                BaseResponse.success(qcApplicationApiService.viewDetailQcByApplicationId(id)));
    }

    @GetMapping(ApiConstant.Application.QC_UPDATE_BY_ID)
    public ResponseEntity<BaseResponse<QcUpdateContextResponse>> getQcUpdateContext(
            @PathVariable("id") UUID id) {
        return ResponseEntity.ok(BaseResponse.success(qcApplicationApiService.getQcUpdateContext(id)));
    }

    @PutMapping(ApiConstant.Application.QC_UPDATE_BY_ID)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> updateQc(
            @PathVariable("id") UUID id,
            @Valid @RequestBody UpdateQcRequest request) {
        return ResponseEntity.ok(BaseResponse.success(qcApplicationApiService.update(id, request)));
    }

    @GetMapping(ApiConstant.Application.CREATE_QC)
    public ResponseEntity<BaseResponse<QcCreateContextResponse>> getQcCreateContext() {
        return ResponseEntity.ok(BaseResponse.success(qcApplicationApiService.getQcCreateContext()));
    }

    /** Luồng FE: QC sau Soft GRN — khớp {@code POST /api/auth/applications/createqc}. */
    @PostMapping(ApiConstant.Application.CREATE_QC)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> createQcFromSoftGrn(
            @Valid @RequestBody CreateQcRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(BaseResponse.success(qcApplicationApiService.createFromSoftGrn(request)));
    }

    @PutMapping(ApiConstant.Application.QC_APPROVE)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> approveQc(
            @PathVariable("id") UUID id,
            @RequestBody ApprovalRequest request) {
        return ResponseEntity.ok(BaseResponse.success(qcApplicationApiService.approve(id, request.getComment())));
    }

    @PutMapping(ApiConstant.Application.QC_REJECT)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> rejectQc(
            @PathVariable("id") UUID id,
            @RequestBody ApprovalRequest request) {
        return ResponseEntity.ok(BaseResponse.success(qcApplicationApiService.reject(id, request.getComment())));
    }

    @GetMapping(ApiConstant.Application.CREATEQC_SOFTGRN_DETAIL)
    public ResponseEntity<BaseResponse<SoftGrnDetailResponse>> getSoftGrnDetailForQcCreate(
            @PathVariable("id") UUID id) {
        return ResponseEntity.ok(BaseResponse.success(qcApplicationApiService.getSoftGrnDetailForCreate(id)));
    }
}
