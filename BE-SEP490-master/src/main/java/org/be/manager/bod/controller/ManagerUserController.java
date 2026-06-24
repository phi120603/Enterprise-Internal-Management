package org.be.manager.bod.controller;

import jakarta.validation.Valid;
import org.be.manager.bod.dto.request.user.CreateUserRequest;
import org.be.manager.bod.dto.request.user.UserDepartmentTransferRequest;
import org.be.manager.bod.dto.request.user.UpdateUserRequest;
import org.be.manager.bod.dto.response.user.UserCreateContextResponse;
import org.be.manager.bod.dto.response.user.UserDetailResponse;
import org.be.manager.bod.dto.response.user.UserTableResponse;
import org.be.manager.bod.dto.response.user.UpdateUserResponse;
import org.be.manager.bod.dto.response.user.UserUpdateContextResponse;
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

import java.util.UUID;

@RestController
@RequestMapping(ApiConstant.User.USERS)
public class ManagerUserController {
    @Autowired
    private IManagerUserService managerUserService;



    @GetMapping(ApiConstant.User.ALL_USERS)
    ResponseEntity<BaseResponse<UserTableResponse>> getAllUser(){
        return ResponseEntity.ok(
                BaseResponse.success(
                        managerUserService.getAllUser()
                )
        );
    }

    @GetMapping(ApiConstant.User.USER_BY_ID)
    ResponseEntity<BaseResponse<UserDetailResponse>> getUserById(@PathVariable UUID id){
        return ResponseEntity.ok(
                BaseResponse.success(
                        managerUserService.getUserById(id)
                )
        );
    }

    @GetMapping(ApiConstant.User.MANAGER_USER_CREATE)
    public ResponseEntity<BaseResponse<UserCreateContextResponse>> getUserCreateContext() {
        return ResponseEntity.ok(
                BaseResponse.success(
                        managerUserService.getUserCreateContext()
                )
        );
    }

    @GetMapping(ApiConstant.User.USER_UPDATE_BY_ID)
    public ResponseEntity<BaseResponse<UserUpdateContextResponse>> getUserUpdateContext(@PathVariable UUID id) {
        return ResponseEntity.ok(
                BaseResponse.success(
                        managerUserService.getUserUpdateContext(id)
                )
        );
    }

    @PostMapping(value = ApiConstant.User.MANAGER_USER_CREATE, consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> createManager(
            @Valid @RequestPart("data") CreateUserRequest request,
            @RequestPart(value = "file", required = false) MultipartFile file) {
        return ResponseEntity.status(HttpStatus.CREATED).body(
                BaseResponse.success(
                        managerUserService.createAccount(request, file)
                )
        );
    }

    @PutMapping(value = ApiConstant.User.USER_UPDATE_BY_ID, consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
        ResponseEntity<BaseResponse<UpdateUserResponse>> updateUserDetail(
            @PathVariable UUID id,
            @Valid @RequestPart("data") UpdateUserRequest request,
            @RequestPart(value = "file", required = false) MultipartFile file) {
        return ResponseEntity.ok(
                BaseResponse.success(
                        managerUserService.updateUserDetail(id, request, file)
                )
        );
    }

    @PutMapping(ApiConstant.User.USER_BY_ID + ApiConstant.User.TRANSFER_DEPARTMENT)
        ResponseEntity<BaseResponse<CreateUpdateResponse>> transferUserDepartment(
            @PathVariable UUID id,
            @RequestBody UserDepartmentTransferRequest request) {
        return ResponseEntity.ok(
                BaseResponse.success(
                        managerUserService.transferUserDepartment(id, request)
                )
        );
    }

}
