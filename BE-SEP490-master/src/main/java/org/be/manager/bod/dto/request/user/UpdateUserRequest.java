package org.be.manager.bod.dto.request.user;

import lombok.*;
import org.be.manager.enums.UserStatus;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class UpdateUserRequest {
    private String userName;
    private String fullName;
    private String phoneNumber;
    private String address;
    private String citizenId;
    private String email;

    private boolean isUpdatingStatus;
    private UserStatus userStatus;
    private String departmentCode;
    private String roleCode;
}
