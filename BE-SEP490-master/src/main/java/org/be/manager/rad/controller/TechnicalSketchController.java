package org.be.manager.rad.controller;

import jakarta.validation.Valid;
import org.be.manager.constant.ApiConstant;
import org.be.manager.constant.BaseResponse;
import org.be.manager.rad.dto.request.sketch.CreateTechnicalSketchRequest;
import org.be.manager.rad.dto.request.sketch.UpdateTechnicalSketchRequest;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchCreateContextResponse;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchUpdateContextResponse;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchTableResponse;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchDetailResponse;
import org.be.manager.rad.service.interfaces.sketch.ITechnicalSketchService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import java.util.UUID;

@RestController
@RequestMapping(ApiConstant.RND.DRAWING)
public class TechnicalSketchController {
    @Autowired
    private ITechnicalSketchService technicalSketchService;

    @GetMapping(ApiConstant.RND.ALL_TECHNICAL)
    public ResponseEntity<BaseResponse<TechnicalSketchTableResponse>> allTechnical() {
        return ResponseEntity.ok(BaseResponse.success(technicalSketchService.getAllTechnical()));
    }

    @GetMapping(ApiConstant.RND.TECHNICAL_BY_ID)
    public ResponseEntity<BaseResponse<TechnicalSketchDetailResponse>> viewDetailTechnical(@PathVariable("id") UUID id) {
        return ResponseEntity.ok(BaseResponse.success(technicalSketchService.viewDetailTechnical(id)));
    }

    @PostMapping(value = ApiConstant.RND.CREATE_TECHNICAL, consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> createTechnical(
            @Valid @RequestPart("data") CreateTechnicalSketchRequest technicalSketchRequest,
            @RequestPart(value = "file", required = false) MultipartFile file) {
        return ResponseEntity.status(HttpStatus.CREATED).body(
                BaseResponse.success(technicalSketchService.createTechnicalBaseOnDraft(technicalSketchRequest, file))
        );
    }

    @GetMapping(ApiConstant.RND.CREATE_TECHNICAL)
    public ResponseEntity<BaseResponse<TechnicalSketchCreateContextResponse>> getSketchCreateContext() {
        return ResponseEntity.ok(BaseResponse.success(technicalSketchService.getSketchCreateContext()));
    }

    @PutMapping(value = ApiConstant.RND.TECHNICAL_UPDATE_BY_ID, consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<CreateUpdateResponse> updateTechnical(
            @PathVariable UUID id,
            @Valid @RequestPart("data") UpdateTechnicalSketchRequest technicalSketchRequest,
            @RequestPart(value = "file", required = false) MultipartFile file) {

        return ResponseEntity.ok(technicalSketchService.updateTechnical(id, technicalSketchRequest, file));
    }

    @GetMapping(ApiConstant.RND.TECHNICAL_UPDATE_BY_ID)
    public ResponseEntity<BaseResponse<TechnicalSketchUpdateContextResponse>> getSketchUpdateContext(@PathVariable UUID id) {
        return ResponseEntity.ok(BaseResponse.success(technicalSketchService.getSketchUpdateContext(id)));
    }
}
