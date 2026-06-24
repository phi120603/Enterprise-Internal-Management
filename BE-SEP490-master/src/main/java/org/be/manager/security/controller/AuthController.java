package org.be.manager.security.controller;

import jakarta.mail.MessagingException;
import lombok.RequiredArgsConstructor;
import org.be.manager.constant.ApiConstant;
import org.be.manager.constant.BaseResponse;
import org.be.manager.security.dto.request.ForgotPasswordRequest;
import org.be.manager.security.dto.request.ResetPasswordRequest;
import org.be.manager.security.service.interfaces.IRedisService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping(ApiConstant.Authentication.AUTH)
public class AuthController {

    private final IRedisService redisService;

    @PostMapping(ApiConstant.Authentication.FORGOT_PASSWORD)
    public ResponseEntity<BaseResponse<String>> forgotPassword(@RequestBody ForgotPasswordRequest forgotPasswordRequest) throws MessagingException {
        redisService.sendOtp(forgotPasswordRequest.getEmail());
        return ResponseEntity.ok(BaseResponse.success("Mã OTP đã được gửi về email của bạn."));
    }

    @PostMapping(ApiConstant.Authentication.RESET_PASSWORD)
    public ResponseEntity<BaseResponse<String>> resetPassword(@RequestBody ResetPasswordRequest resetPasswordRequest) {
        redisService.resetPassword(
                resetPasswordRequest.getEmail(),
                resetPasswordRequest.getOtp(),
                resetPasswordRequest.getNewPassword()
        );
        return ResponseEntity.ok(BaseResponse.success("Mật khẩu đã được thay đổi thành công."));
    }
}