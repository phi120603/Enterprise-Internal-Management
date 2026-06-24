package org.be.manager.rad.controller;

import jakarta.validation.Valid;
import org.be.manager.constant.ApiConstant;
import org.be.manager.constant.BaseResponse;
import org.be.manager.rad.dto.request.fabric.CreateFabricCategoryRequest;
import org.be.manager.rad.dto.request.fabric.UpdateFabricCategoryRequest;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.rad.dto.response.fabric.FabricCategoryTableResponse;
import org.be.manager.rad.dto.response.fabric.FabricCategoryDetailResponse;
import org.be.manager.rad.dto.response.fabric.FabricUpdateContextResponse;
import org.be.manager.rad.service.interfaces.fabric.IFabricCategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequestMapping(ApiConstant.RND.DRAWING)
public class FabricCategoryController {
    @Autowired
    private IFabricCategoryService fabricCategoryService;

    @GetMapping(ApiConstant.RND.ALL_FABRIC)
    public ResponseEntity<BaseResponse<FabricCategoryTableResponse>> allFabric() {
        return ResponseEntity.ok(BaseResponse.success(fabricCategoryService.getAllFabricCategory()));
    }

    @GetMapping(ApiConstant.RND.CATEGORY_BY_ID)
    public ResponseEntity<BaseResponse<FabricCategoryDetailResponse>> getFabricCategoryDetail(@PathVariable UUID id) {
        return ResponseEntity.ok(BaseResponse.success(fabricCategoryService.viewDetailFabricCategory(id)));
    }

    @PostMapping(ApiConstant.RND.FABRIC_CATEGORIES)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> createFabric(
            @Valid @RequestBody CreateFabricCategoryRequest request) {

        return ResponseEntity.status(HttpStatus.CREATED).body(
                BaseResponse.success(fabricCategoryService.createFabric(request))
        );
    }

    @GetMapping(ApiConstant.RND.FABRIC_CATEGORIES)
    public ResponseEntity<BaseResponse<Void>> getFabricCreateContext() {
        return ResponseEntity.ok(BaseResponse.success(fabricCategoryService.getFabricCreateContext()));
    }

    @PutMapping(ApiConstant.RND.CATEGORY_UPDATE_BY_ID)
    public ResponseEntity<CreateUpdateResponse> updateFabric(
            @PathVariable UUID id,
            @RequestBody UpdateFabricCategoryRequest fabricCategoryRequest) {
        return ResponseEntity.ok(fabricCategoryService.updateFabricCategory(id, fabricCategoryRequest));
    }

    @GetMapping(ApiConstant.RND.CATEGORY_UPDATE_BY_ID)
    public ResponseEntity<BaseResponse<FabricUpdateContextResponse>> getFabricUpdateContext(@PathVariable UUID id) {
        return ResponseEntity.ok(BaseResponse.success(fabricCategoryService.getFabricUpdateContext(id)));
    }
}
