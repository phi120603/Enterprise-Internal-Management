package org.be.manager.security.controller;

import lombok.AllArgsConstructor;
import org.be.manager.constant.ApiConstant;
import org.be.manager.security.dto.request.AuthRequest;
import org.be.manager.security.dto.response.AuthResponse;
import org.be.manager.security.service.interfaces.IAuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@AllArgsConstructor
@RequestMapping(ApiConstant.Authentication.AUTH)
public class LoginController {
    private final IAuthService authService;

    @PostMapping
    public ResponseEntity<AuthResponse> login(@RequestBody AuthRequest authRequest) {
        AuthResponse authResponse = authService.authenticate(authRequest);
        return ResponseEntity.ok(authResponse);
    }

    @PostMapping(ApiConstant.Authentication.LOGOUT)
    public ResponseEntity<?> logout() {
        return ResponseEntity.ok("LOGOUT_SUCCESS");
    }
}
