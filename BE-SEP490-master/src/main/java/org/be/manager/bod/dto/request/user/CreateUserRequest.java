package org.be.manager.bod.dto.request.user;

import lombok.*;
import org.be.manager.enums.CodeRole;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class CreateUserRequest {
    private String userName;
    private String fullName;
    private String phoneNumber;
    private String address;
    private String citizenId;
    private String email;

    private String password;

    private String departmentCode;
    private CodeRole codeRole;
}
