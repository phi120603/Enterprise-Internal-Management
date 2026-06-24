package org.be.manager.security.service.impl.profile;

import lombok.RequiredArgsConstructor;
import org.be.manager.security.dto.request.profile.UpdateProfileRequest;
import org.be.manager.security.dto.response.profile.ProfileDto;
import org.be.manager.security.dto.response.profile.ProfilePerms;
import org.be.manager.security.dto.response.profile.ProfileResponse;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.security.service.interfaces.profile.IProfileDomainService;
import org.be.manager.security.service.interfaces.profile.IProfilePermService;
import org.be.manager.security.service.interfaces.profile.IProfileService;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ProfileService implements IProfileService {

    private final IProfileDomainService profileDomainService;
    private final IProfilePermService profilePermService;

    @Override
    public String getUserProfileImageById(UUID id) {
        profilePermService.checkGetUserProfileImageById(id);
        return profileDomainService.getUserProfileImageById(id);
    }

    @Override
    public ProfileResponse getProfileByEmail(String email) {
        profilePermService.checkGetProfileByEmail(email);
        ProfileDto data = profileDomainService.getProfileByEmail(email);
        ProfilePerms perms = profilePermService.buildProfilePerms();
        return new ProfileResponse(data, perms);
    }

    @Override
    public CreateUpdateResponse updateMyProfile(String email, UpdateProfileRequest request, MultipartFile file) {
        profilePermService.checkUpdateMyProfile(email);
        return profileDomainService.updateMyProfile(email, request, file);
    }

    @Override
    public void changePassword(String email, String oldPassword, String newPassword) {
        profilePermService.checkChangePassword(email);
        profileDomainService.changPassword(email, oldPassword, newPassword);
    }
}