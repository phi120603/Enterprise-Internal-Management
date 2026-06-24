package org.be.manager.bod.dto.request.user;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class CreateStaffUserRequest {
    private String userName;
    private String fullName;
    private String phoneNumber;
    private String address;
    private String citizenId;
    private String email;

    private String password;

    private String departmentCode;
}
