package org.be.manager.bod.controller;

import org.be.manager.bod.dto.response.role.RoleResponse;
import org.be.manager.bod.service.interfaces.role.IRoleService;
import org.be.manager.constant.ApiConstant;
import org.be.manager.constant.BaseResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping(ApiConstant.Roles.ROLES)
public class RoleController {

    @Autowired
    private IRoleService roleService;

    @GetMapping(ApiConstant.Roles.ALL_ROLES)
    public ResponseEntity<BaseResponse<List<RoleResponse>>> getAllRoles() {
        return ResponseEntity.ok(BaseResponse.success(roleService.getAllRoles()));
    }
}
