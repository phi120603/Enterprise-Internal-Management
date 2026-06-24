package org.be.manager.security.controller;

import jakarta.validation.Valid;
import jakarta.servlet.http.HttpServletRequest;
import org.be.manager.constant.ApiConstant;
import org.be.manager.constant.BaseResponse;
import org.be.manager.security.dto.request.ChangePasswordRequest;
import org.be.manager.security.dto.request.profile.UpdateProfileRequest;
import org.be.manager.security.dto.response.profile.ProfileResponse;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.security.service.interfaces.profile.IProfileService;
import org.be.manager.util.JwtTokenUtil;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.UUID;

@RestController
@RequestMapping(ApiConstant.User.USERS)
public class ProfileController {

    private final IProfileService profileService;
    private final JwtTokenUtil jwtTokenUtil;

    public ProfileController(IProfileService profileService, JwtTokenUtil jwtTokenUtil) {
        this.profileService = profileService;
        this.jwtTokenUtil = jwtTokenUtil;
    }

    @GetMapping(ApiConstant.User.PROFILE_IMAGE)
    public ResponseEntity<BaseResponse<String>> getMyProfileImage(@PathVariable UUID userId) {
        return ResponseEntity.ok(BaseResponse.success(profileService.getUserProfileImageById(userId)));
    }

    @GetMapping(ApiConstant.User.ME)
    public ResponseEntity<BaseResponse<ProfileResponse>> getMyProfile(Authentication authentication, HttpServletRequest request) {
        String email = resolveCurrentEmail(authentication, request);
        if (email == null || email.isBlank()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(BaseResponse.error("Unauthorized", HttpStatus.UNAUTHORIZED.value()));
        }

        ProfileResponse profile = profileService.getProfileByEmail(email);
        return ResponseEntity.ok(BaseResponse.success(profile));
    }

    @PutMapping(value = ApiConstant.User.ME, consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> updateMyProfile(
            Authentication authentication,
            HttpServletRequest httpRequest,
            @Valid @RequestPart("data") UpdateProfileRequest updateProfileRequest,
            @RequestPart(value = "file", required = false) MultipartFile file) {
        String email = resolveCurrentEmail(authentication, httpRequest);
        if (email == null || email.isBlank()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(BaseResponse.error("Unauthorized", HttpStatus.UNAUTHORIZED.value()));
        }
        return ResponseEntity.ok(BaseResponse.success(profileService.updateMyProfile(email, updateProfileRequest, file)));
    }

    @PostMapping(ApiConstant.User.CHANGE_PASSWORD)
    public ResponseEntity<BaseResponse<String>> changePassword(Authentication authentication,
                                            HttpServletRequest request,
                                            @Valid @RequestBody ChangePasswordRequest changPasswordResponse) {
        String email = resolveCurrentEmail(authentication, request);
        if (email == null || email.isBlank()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(BaseResponse.error("Unauthorized", HttpStatus.UNAUTHORIZED.value()));
        }

        profileService.changePassword(
                email,
                changPasswordResponse.getOldPassword(),
                changPasswordResponse.getNewPassword()
        );
        return ResponseEntity.ok(BaseResponse.success("Mật khẩu đã được thay đổi thành công."));
    }

    private String resolveCurrentEmail(Authentication authentication, HttpServletRequest request) {
        if (authentication != null && authentication.getName() != null
                && !"anonymousUser".equalsIgnoreCase(authentication.getName())) {
            return authentication.getName();
        }

        String header = request.getHeader("Authorization");
        if (header == null || !header.startsWith("Bearer ")) {
            return null;
        }

        String token = header.substring(7).trim();
        try {
            return jwtTokenUtil.extractEmail(token);
        } catch (Exception ignored) {
            return null;
        }
    }
}
