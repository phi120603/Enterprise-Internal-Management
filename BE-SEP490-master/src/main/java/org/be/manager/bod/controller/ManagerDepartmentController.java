package org.be.manager.bod.controller;

import org.be.manager.bod.dto.request.department.CreateDepartmentRequest;
import org.be.manager.bod.dto.request.department.UpdateDepartmentRequest;
import org.be.manager.bod.dto.response.department.DepartmentDetailResponse;
import org.be.manager.bod.dto.response.department.DepartmentTableResponse;
import org.be.manager.bod.dto.response.department.DepartmentUpdateContextResponse;
import org.be.manager.bod.dto.response.department.UpdateDepartmentResponse;
import org.be.manager.bod.service.interfaces.department.IDepartmentService;
import org.be.manager.constant.ApiConstant;
import org.be.manager.constant.BaseResponse;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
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
@RequestMapping(ApiConstant.Departments.DEPARTMENTS)
public class ManagerDepartmentController {
    @Autowired
        private IDepartmentService mangerDepartmentService;

    @GetMapping(ApiConstant.Departments.ALL_DEPARTMENTS)
    public ResponseEntity<BaseResponse<DepartmentTableResponse>> getAllDepartments() {
        return ResponseEntity.ok(
                BaseResponse.success(
                        mangerDepartmentService.getAllDepartment()
                )
        );
    }

    @GetMapping(ApiConstant.Departments.DEPARTMENT_BY_ID)
    public ResponseEntity<BaseResponse<DepartmentDetailResponse>> getDepartmentById(@PathVariable("id") UUID id) {
        return ResponseEntity.ok(
                BaseResponse.success(
                        mangerDepartmentService.getDepartmentById(id)
                )
        );
    }

    @GetMapping(ApiConstant.Departments.DEPARTMENT_CREATE)
    public ResponseEntity<BaseResponse<Void>> getDepartmentCreateContext() {
        return ResponseEntity.ok(
                BaseResponse.success(
                        mangerDepartmentService.getDepartmentCreateContext()
                )
        );
    }

    @PostMapping(ApiConstant.Departments.DEPARTMENT_CREATE)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> createDepartment(
            @RequestBody CreateDepartmentRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(
                BaseResponse.success(
                        mangerDepartmentService.createDepartment(request)
                )
        );
    }

    @GetMapping(ApiConstant.Departments.DEPARTMENT_UPDATE_BY_ID)
    public ResponseEntity<BaseResponse<DepartmentUpdateContextResponse>> getDepartmentUpdateContext(@PathVariable("id") UUID id) {
        return ResponseEntity.ok(
                BaseResponse.success(
                        mangerDepartmentService.getDepartmentUpdateContext(id)
                )
        );
    }

    @PutMapping(ApiConstant.Departments.DEPARTMENT_UPDATE_BY_ID)
        public ResponseEntity<BaseResponse<UpdateDepartmentResponse>> updateDepartmentById(
            @PathVariable("id") UUID id,
            @RequestBody UpdateDepartmentRequest request) {
        return ResponseEntity.ok(
                BaseResponse.success(
                        mangerDepartmentService.updateDepartmentById(id, request)
                )
        );
    }
}
