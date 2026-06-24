package org.be.manager.security.dto.request;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class CreateUserRequest {
    private String username;
    private String fullName;
    private String phoneNumber;
    private String address;
    private String citizenId;
    private String email;

    private String password;

    private String role;
    private String department;
}