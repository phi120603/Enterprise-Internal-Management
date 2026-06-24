package org.be.manager.security.service.interfaces.profile;

import org.be.manager.security.dto.request.profile.UpdateProfileRequest;
import org.be.manager.security.dto.response.profile.ProfileDto;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.springframework.web.multipart.MultipartFile;

import java.util.UUID;

public interface IProfileDomainService {
    String getUserProfileImageById(UUID id);

    ProfileDto getProfileByEmail(String email);

    CreateUpdateResponse updateMyProfile(String email, UpdateProfileRequest request, MultipartFile file);

    void changPassword(String email, String oldPassword, String newPassword);
}