package org.be.manager.bod.dto.response.user;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.be.manager.enums.CodeRole;
import org.be.manager.enums.UserStatus;

import java.util.UUID;

@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
public class UserDetailDto {
    private UUID id;
    private String userName;
    private UserStatus userStatus;

    private UUID departmentId;
    private String departmentName;
    private String departmentCode;
    private UUID roleId;
    private String roleName;
    private CodeRole roleCode;

    private String fullName;
    private String citizenId;
    private String address;
    private String phoneNumber;
    private String email;
    private String imageUrl;
}
