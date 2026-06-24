package org.be.manager.application.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.be.manager.application.dto.request.application.ApprovalRequest;
import org.be.manager.application.dto.request.outboundnote.CreateOutboundNoteRequest;
import org.be.manager.application.dto.request.outboundnote.UpdateOutboundNoteRequest;
import org.be.manager.application.dto.response.hardgrn.HardGrnDetailResponse;
import org.be.manager.application.dto.response.outboundnote.OutboundNoteCreateContextResponse;
import org.be.manager.application.dto.response.outboundnote.OutboundNoteDetailResponse;
import org.be.manager.application.dto.response.outboundnote.OutboundNoteTableResponse;
import org.be.manager.application.dto.response.qc.QcDetailResponse;
import org.be.manager.application.dto.response.outboundnote.OutboundNoteUpdateContextResponse;
import org.be.manager.application.service.interfaces.outboundnote.IOutboundNoteService;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchDetailResponse;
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
public class OutboundNoteController {

    private final IOutboundNoteService outboundNoteService;

    @GetMapping(ApiConstant.Application.ALL_OUTBOUND_NOTE)
    public ResponseEntity<BaseResponse<OutboundNoteTableResponse>> allOutboundNotes(
            @RequestParam(required = false) String title) {
        return ResponseEntity.ok(BaseResponse.success(outboundNoteService.listAll(title)));
    }

    @GetMapping(ApiConstant.Application.OUTBOUND_NOTE_BY_ID)
    public ResponseEntity<BaseResponse<OutboundNoteDetailResponse>> outboundNoteDetail(
            @PathVariable("id") UUID id) {
        return ResponseEntity.ok(BaseResponse.success(outboundNoteService.getById(id)));
    }

    @GetMapping(ApiConstant.Application.OUTBOUND_NOTE_BY_APP_ID)
    public ResponseEntity<BaseResponse<OutboundNoteDetailResponse>> viewDetailOutboundNoteByApplicationId(
            @PathVariable("id") UUID id) {
        return ResponseEntity.ok(
                BaseResponse.success(outboundNoteService.viewDetailByApplicationId(id)));
    }

    @GetMapping(ApiConstant.Application.CREATE_OUTBOUND_NOTE)
    public ResponseEntity<BaseResponse<OutboundNoteCreateContextResponse>> getOutboundNoteCreateContext() {
        return ResponseEntity.ok(BaseResponse.success(outboundNoteService.getOutboundNoteCreateContext()));
    }

    @PostMapping(ApiConstant.Application.CREATE_OUTBOUND_NOTE)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> createOutboundNote(
            @Valid @RequestBody CreateOutboundNoteRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(BaseResponse.success(outboundNoteService.create(request)));
    }

    @GetMapping(ApiConstant.Application.OUTBOUND_NOTE_UPDATE_BY_ID)
    public ResponseEntity<BaseResponse<OutboundNoteUpdateContextResponse>> getOutboundNoteUpdateContext(
            @PathVariable("id") UUID id) {
        return ResponseEntity.ok(BaseResponse.success(outboundNoteService.getOutboundNoteUpdateContext(id)));
    }

    @PutMapping(ApiConstant.Application.OUTBOUND_NOTE_UPDATE_BY_ID)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> updateOutboundNote(
            @PathVariable("id") UUID id,
            @Valid @RequestBody UpdateOutboundNoteRequest request) {
        return ResponseEntity.ok(BaseResponse.success(outboundNoteService.update(id, request)));
    }

    @PutMapping(ApiConstant.Application.OUTBOUND_NOTE_APPROVE)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> approveOutboundNote(
            @PathVariable("id") UUID id,
            @RequestBody ApprovalRequest request) {
        return ResponseEntity.ok(BaseResponse.success(outboundNoteService.approve(id, request.getComment())));
    }

    @PutMapping(ApiConstant.Application.OUTBOUND_NOTE_REJECT)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> rejectOutboundNote(
            @PathVariable("id") UUID id,
            @RequestBody ApprovalRequest request) {
        return ResponseEntity.ok(BaseResponse.success(outboundNoteService.reject(id, request.getComment())));
    }

    @GetMapping(ApiConstant.Application.CREATEOUTBOUNDNOTE_HARDGRN_DETAIL)
    public ResponseEntity<BaseResponse<HardGrnDetailResponse>> getHardGrnDetailForOutboundNoteCreate(
            @PathVariable("id") UUID id) {
        return ResponseEntity.ok(BaseResponse.success(outboundNoteService.getHardGrnDetailForCreate(id)));
    }

    @GetMapping(ApiConstant.Application.UPDATEOUTBOUNDNOTE_HARDGRN_DETAIL)
    public ResponseEntity<BaseResponse<HardGrnDetailResponse>> getHardGrnDetailForOutboundNoteUpdate(
            @PathVariable("id") UUID id) {
        return ResponseEntity.ok(BaseResponse.success(outboundNoteService.getHardGrnDetailForUpdate(id)));
    }

    @GetMapping(ApiConstant.Application.CREATEOUTBOUNDNOTE_TECHNICAL_DETAIL)
    public ResponseEntity<BaseResponse<TechnicalSketchDetailResponse>> getSketchDetailForOutboundNoteCreate(
            @PathVariable("id") UUID id) {
        return ResponseEntity.ok(BaseResponse.success(outboundNoteService.getSketchDetailForCreate(id)));
    }

    @GetMapping(ApiConstant.Application.UPDATEOUTBOUNDNOTE_TECHNICAL_DETAIL)
    public ResponseEntity<BaseResponse<TechnicalSketchDetailResponse>> getSketchDetailForOutboundNoteUpdate(
            @PathVariable("id") UUID id) {
        return ResponseEntity.ok(BaseResponse.success(outboundNoteService.getSketchDetailForUpdate(id)));
    }

    @GetMapping(ApiConstant.Application.CREATEOUTBOUNDNOTE_QC_DETAIL)
    public ResponseEntity<BaseResponse<QcDetailResponse>> getQcDetailForOutboundNoteCreate(
            @PathVariable("id") UUID id) {
        return ResponseEntity.ok(BaseResponse.success(outboundNoteService.getQcDetailForOutboundNote(id)));
    }

    @GetMapping(ApiConstant.Application.UPDATEOUTBOUNDNOTE_QC_DETAIL)
    public ResponseEntity<BaseResponse<QcDetailResponse>> getQcDetailForOutboundNoteUpdate(
            @PathVariable("id") UUID id) {
        return ResponseEntity.ok(BaseResponse.success(outboundNoteService.getQcDetailForOutboundNote(id)));
    }
}
