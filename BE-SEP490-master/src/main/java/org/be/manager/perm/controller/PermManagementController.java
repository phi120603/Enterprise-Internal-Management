package org.be.manager.perm.controller;

import lombok.RequiredArgsConstructor;
import org.be.manager.constant.ApiConstant;
import org.be.manager.constant.BaseResponse;
import org.be.manager.perm.dto.request.UpdatePermRequest;
import org.be.manager.perm.dto.response.PermDetailResponse;
import org.be.manager.perm.dto.response.PermTableResponse;
import org.be.manager.perm.service.interfaces.IPermManagementService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequiredArgsConstructor
@RequestMapping(ApiConstant.PermManagement.PERMISSIONS)
public class PermManagementController {

    private final IPermManagementService permManagementService;

    @GetMapping
    public ResponseEntity<BaseResponse<PermTableResponse>> getPermTable() {
        return ResponseEntity.ok(BaseResponse.success(permManagementService.getPermTable()));
    }

    @GetMapping(ApiConstant.PermManagement.PERM_BY_ID)
    public ResponseEntity<BaseResponse<PermDetailResponse>> getPermDetail(@PathVariable UUID id) {
        return ResponseEntity.ok(BaseResponse.success(permManagementService.getPermDetail(id)));
    }

    @PutMapping(ApiConstant.PermManagement.PERM_BY_ID)
    public ResponseEntity<BaseResponse<Void>> updatePerm(
            @PathVariable UUID id,
            @RequestBody UpdatePermRequest request) {
        permManagementService.updatePerm(id, request);
        return ResponseEntity.ok(BaseResponse.success(null));
    }
}
