package org.be.manager.security.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class ChangePasswordRequest {
    @NotBlank(message = "oldPassword is required")
    @Size(min = 6, max = 100, message = "oldPassword must be between 6 and 100 characters")
    String oldPassword;

    @NotBlank(message = "newPassword is required")
    @Size(min = 6, max = 100, message = "newPassword must be between 6 and 100 characters")
    String newPassword;
}
