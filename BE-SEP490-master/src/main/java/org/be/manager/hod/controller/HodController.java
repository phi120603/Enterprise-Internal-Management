package org.be.manager.hod.controller;

import jakarta.validation.Valid;
import org.be.manager.bod.dto.request.user.CreateStaffUserRequest;
import org.be.manager.bod.dto.response.user.UserCreateContextResponse;
import org.be.manager.bod.service.interfaces.user.IManagerUserService;
import org.be.manager.constant.ApiConstant;
import org.be.manager.constant.BaseResponse;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping(ApiConstant.Hod.HOD)
//@PreAuthorize()
public class HodController {

    @Autowired
    private IManagerUserService managerUserService;

    @GetMapping(ApiConstant.Hod.STAFF_USER_CREATE)
    public ResponseEntity<BaseResponse<UserCreateContextResponse>> getStaffCreateContext() {
        return ResponseEntity.ok(
                BaseResponse.success(managerUserService.getUserCreateContext())
        );
    }

    @PostMapping(value = ApiConstant.Hod.STAFF_USER_CREATE, consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> createStaffByManager(
            @Valid @RequestPart("data") CreateStaffUserRequest request,
            @RequestPart(value = "file", required = false) MultipartFile file) {
        return ResponseEntity.status(HttpStatus.CREATED).body(
                BaseResponse.success(managerUserService.createStaffAccountByManager(request, file))
        );
    }

}
