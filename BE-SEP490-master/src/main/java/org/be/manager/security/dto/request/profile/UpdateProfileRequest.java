package org.be.manager.security.dto.request.profile;

import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UpdateProfileRequest {
    @Size(max = 100, message = "username must be at most 100 characters")
    private String username;

    @Size(max = 150, message = "fullName must be at most 150 characters")
    private String fullName;

    @Pattern(
            regexp = "^$|^[0-9+\\-\\s]{9,20}$",
            message = "phoneNumber format is invalid"
    )
    private String phoneNumber;

    @Size(max = 255, message = "address must be at most 255 characters")
    private String address;

    private String citizenId;

    private String email;
}
