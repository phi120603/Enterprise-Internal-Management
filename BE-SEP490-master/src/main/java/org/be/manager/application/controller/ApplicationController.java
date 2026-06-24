package org.be.manager.application.controller;

import lombok.RequiredArgsConstructor;
import org.be.manager.application.dto.response.application.ApplicationResponse;
import org.be.manager.application.service.interfaces.application.IApplicationService;
import org.be.manager.constant.ApiConstant;
import org.be.manager.constant.BaseResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping(ApiConstant.Application.APPLICATION)
@RequiredArgsConstructor
public class ApplicationController {

    private final IApplicationService applicationService;

    @GetMapping(ApiConstant.Application.ALL_APPLICATION)
    public ResponseEntity<BaseResponse<ApplicationResponse>> allApplication() {
        return ResponseEntity.ok(BaseResponse.success(applicationService.applicationList()));
    }
}
