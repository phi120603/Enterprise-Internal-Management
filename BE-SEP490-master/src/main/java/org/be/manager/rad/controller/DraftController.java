package org.be.manager.rad.controller;

import jakarta.validation.Valid;
import org.be.manager.constant.ApiConstant;
import org.be.manager.constant.BaseResponse;
import org.be.manager.rad.dto.request.draft.CreateDraftRequest;
import org.be.manager.rad.dto.request.draft.UpdateDraftRequest;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.rad.dto.response.draft.DraftCreateContextResponse;
import org.be.manager.rad.dto.response.draft.DraftTableResponse;
import org.be.manager.rad.dto.response.draft.DraftDetailResponse;
import org.be.manager.rad.dto.response.draft.DraftUpdateContextResponse;
import org.be.manager.rad.service.interfaces.draft.IDraftService;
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
public class DraftController {
    @Autowired
    private IDraftService draftService;

    @GetMapping(ApiConstant.RND.ALL_DRAFT)
    public ResponseEntity<BaseResponse<DraftTableResponse>> getAllDraft() {
        return ResponseEntity.ok(BaseResponse.success(draftService.getAllDraft()));
    }

    @GetMapping(ApiConstant.RND.DRAFT_BY_ID)
    public ResponseEntity<BaseResponse<DraftDetailResponse>> viewDetailDraft(@PathVariable("id") UUID id) {
        return ResponseEntity.ok(BaseResponse.success(draftService.viewDetailDraft(id)));
    }

    @PostMapping(value = ApiConstant.RND.CREATE_DRAFT, consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> createDraft(
            @Valid @RequestPart("data") CreateDraftRequest draftRequest,
            @RequestPart(value = "file", required = false) MultipartFile file) {

        return ResponseEntity.status(HttpStatus.CREATED).body(
                BaseResponse.success(draftService.createDraft(draftRequest, file))
        );
    }

    @GetMapping(ApiConstant.RND.CREATE_DRAFT)
    public ResponseEntity<BaseResponse<DraftCreateContextResponse>> getDraftCreateContext() {
        return ResponseEntity.ok(BaseResponse.success(draftService.getDraftCreateContext()));
    }

    @PutMapping(value = ApiConstant.RND.DRAFT_UPDATE_BY_ID, consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<CreateUpdateResponse> updateDraft(
            @PathVariable UUID id,
            @Valid @RequestPart("data") UpdateDraftRequest draftRequest,
            @RequestPart(value = "file", required = false) MultipartFile file) {

        return ResponseEntity.ok(draftService.updateDraft(id, draftRequest, file));
    }

    @GetMapping(ApiConstant.RND.DRAFT_UPDATE_BY_ID)
    public ResponseEntity<BaseResponse<DraftUpdateContextResponse>> getDraftUpdateContext(@PathVariable UUID id) {
        return ResponseEntity.ok(BaseResponse.success(draftService.getDraftUpdateContext(id)));
    }
}
