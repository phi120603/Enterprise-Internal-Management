package org.be.manager.security.service.interfaces.profile;

import org.be.manager.security.dto.response.profile.ProfilePerms;

import java.util.UUID;

public interface IProfilePermService {
    void checkGetUserProfileImageById(UUID id);

    void checkGetProfileByEmail(String email);

    void checkUpdateMyProfile(String email);

    void checkChangePassword(String email);

    ProfilePerms buildProfilePerms();
}