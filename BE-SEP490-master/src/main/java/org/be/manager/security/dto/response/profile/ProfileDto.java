package org.be.manager.security.dto.response.profile;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.enums.UserStatus;

import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProfileDto {
    private UUID id;
    private String userName;
    private String fullName;
    private String email;
    private String phoneNumber;
    private String address;
    private UserStatus userStatus;
    private String citizenId;
    private String imageUrl;
    private UUID departmentId;
    private String departmentName;
    private UUID roleId;
    private String roleName;
}
