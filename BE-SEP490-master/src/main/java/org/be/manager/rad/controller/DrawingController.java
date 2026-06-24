package org.be.manager.rad.controller;

import jakarta.validation.Valid;
import org.be.manager.constant.ApiConstant;
import org.be.manager.constant.BaseResponse;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.rad.dto.request.drawing.CreateDrawingRequest;
import org.be.manager.rad.dto.request.drawing.UpdateDrawingRequest;
import org.be.manager.rad.dto.response.drawing.DrawingCreateContextResponse;
import org.be.manager.rad.dto.response.drawing.DrawingUpdateContextResponse;
import org.be.manager.rad.dto.response.drawing.DrawingTableResponse;
import org.be.manager.rad.dto.response.drawing.DrawingDetailResponse;
import org.be.manager.rad.service.interfaces.drawing.IDrawingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping(ApiConstant.RND.DRAWING)
public class DrawingController {
    @Autowired
    private IDrawingService drawingService;

    @GetMapping(ApiConstant.RND.ALL_DRAWING)
    public ResponseEntity<BaseResponse<DrawingTableResponse>> getAllDrawing() {
        return ResponseEntity.ok(BaseResponse.success(drawingService.getAllDrawing()));
    }

    @GetMapping(ApiConstant.RND.DRAWING_BY_ID)
    public ResponseEntity<BaseResponse<DrawingDetailResponse>> getDrawingDetail(@PathVariable UUID id) {

        DrawingDetailResponse response = drawingService.getDrawingDetail(id);

        return ResponseEntity.ok(BaseResponse.success(response));
    }

    @PostMapping(ApiConstant.RND.CREATE_DRAWING)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> createDrawing(
            @Valid @RequestBody CreateDrawingRequest drawingRequest) {
        return ResponseEntity.status(HttpStatus.CREATED).body(
                BaseResponse.success(
                    drawingService.createDrawing(drawingRequest)
                )
        );
    }

    @GetMapping(ApiConstant.RND.CREATE_DRAWING)
    public ResponseEntity<BaseResponse<DrawingCreateContextResponse>> getCollectionCreateContext() {
        return ResponseEntity.ok(BaseResponse.success(drawingService.getCollectionCreateContext()));
    }

    @PutMapping(ApiConstant.RND.DRAWING_UPDATE_BY_ID)
    public ResponseEntity<CreateUpdateResponse> updateDrawing(
            @PathVariable UUID id,
            @RequestBody UpdateDrawingRequest drawingRequest){

        return ResponseEntity.ok(
                drawingService.updateDrawing(id, drawingRequest)
        );
    }

    @GetMapping(ApiConstant.RND.DRAWING_UPDATE_BY_ID)
    public ResponseEntity<BaseResponse<DrawingUpdateContextResponse>> getDrawingUpdateContext(@PathVariable UUID id) {
        return ResponseEntity.ok(BaseResponse.success(drawingService.getDrawingUpdateContext(id)));
    }
}
