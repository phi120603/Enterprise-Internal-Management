package org.be.manager.application.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.be.manager.application.dto.request.application.ApprovalRequest;
import org.be.manager.application.dto.request.record.CreateRecordRequest;
import org.be.manager.application.dto.response.outboundnote.OutboundNoteDetailResponse;
import org.be.manager.application.dto.response.record.RecordCreateContextResponse;
import org.be.manager.application.dto.response.record.RecordDetailResponse;
import org.be.manager.application.dto.response.record.RecordTableResponse;
import org.be.manager.application.service.interfaces.record.IRecordService;
import org.be.manager.bod.dto.response.vendor.VendorDetailResponse;
import org.be.manager.constant.ApiConstant;
import org.be.manager.constant.BaseResponse;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchDetailResponse;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.UUID;

@RestController
@RequiredArgsConstructor
@RequestMapping(ApiConstant.Records.RECORDS)
public class RecordController {

    private final IRecordService recordService;

    @GetMapping
    public ResponseEntity<BaseResponse<RecordTableResponse>> getRecords() {
        return ResponseEntity.ok(BaseResponse.success(recordService.listRecords()));
    }

    @GetMapping(ApiConstant.Records.RECORD_BY_ID)
    public ResponseEntity<BaseResponse<RecordDetailResponse>> getRecord(@PathVariable UUID id) {
        return ResponseEntity.ok(BaseResponse.success(recordService.getRecordById(id)));
    }

    @GetMapping(ApiConstant.Records.RECORD_BY_APP_ID)
    public ResponseEntity<BaseResponse<RecordDetailResponse>> viewDetailRecordByApplicationId(
            @PathVariable("id") UUID id){

        return ResponseEntity.ok(BaseResponse.success(recordService.viewDetailRecordByApplicationId(id)));
    }

    @GetMapping(ApiConstant.Records.CREATE_RECORD)
    public ResponseEntity<BaseResponse<RecordCreateContextResponse>> getRecordCreateContext() {
        return ResponseEntity.ok(BaseResponse.success(recordService.getRecordCreateContext()));
    }

    @PostMapping(value = ApiConstant.Records.CREATE_RECORD, consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> createRecord(
            @Valid @RequestPart("data") CreateRecordRequest request,
            @RequestPart(value = "file", required = false) MultipartFile file) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(BaseResponse.success(recordService.createRecord(request, file)));
    }

    @PutMapping(ApiConstant.Records.RECORD_APPROVE)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> approveRecord(
            @PathVariable("id") UUID id,
            @RequestBody ApprovalRequest request) {
        return ResponseEntity.ok(BaseResponse.success(recordService.approve(id, request.getComment())));
    }

    @PutMapping(ApiConstant.Records.RECORD_REJECT)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> rejectRecord(
            @PathVariable("id") UUID id,
            @RequestBody ApprovalRequest request) {
        return ResponseEntity.ok(BaseResponse.success(recordService.reject(id, request.getComment())));
    }

    @GetMapping(ApiConstant.Records.CREATE_RECORD_OUTBOUND_NOTE_DETAIL)
    public ResponseEntity<BaseResponse<OutboundNoteDetailResponse>> getOutboundNoteDetailForCreate(
            @PathVariable("id") UUID id) {
        return ResponseEntity.ok(BaseResponse.success(recordService.getOutboundNoteDetailForCreate(id)));
    }

    @GetMapping(ApiConstant.Records.CREATE_RECORD_SKETCH_DETAIL)
    public ResponseEntity<BaseResponse<TechnicalSketchDetailResponse>> getSketchDetailForCreate(
            @PathVariable("id") UUID id) {
        return ResponseEntity.ok(BaseResponse.success(recordService.getSketchDetailForCreate(id)));
    }

    @GetMapping(ApiConstant.Records.CREATE_RECORD_VENDOR_DETAIL)
    public ResponseEntity<BaseResponse<VendorDetailResponse>> getVendorDetailForCreate(
            @PathVariable("id") UUID id) {
        return ResponseEntity.ok(BaseResponse.success(recordService.getVendorDetailForCreate(id)));
    }
}
