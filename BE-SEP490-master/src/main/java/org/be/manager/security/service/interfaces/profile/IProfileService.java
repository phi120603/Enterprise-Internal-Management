package org.be.manager.security.service.interfaces.profile;

import org.be.manager.security.dto.request.profile.UpdateProfileRequest;
import org.be.manager.security.dto.response.profile.ProfileResponse;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.springframework.web.multipart.MultipartFile;

import java.util.UUID;

public interface IProfileService {
    String getUserProfileImageById(UUID id);

    ProfileResponse getProfileByEmail(String email);

    CreateUpdateResponse updateMyProfile(String email, UpdateProfileRequest request, MultipartFile file);

    void changePassword(String email, String oldPassword, String newPassword);
}