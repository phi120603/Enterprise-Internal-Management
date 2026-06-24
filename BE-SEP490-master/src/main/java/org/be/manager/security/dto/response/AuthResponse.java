
package org.be.manager.security.dto.response;

import lombok.*;

import java.util.List;

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
@Data
public class AuthResponse{
    private String token;
    private String email;
    private List<String> role;
    private List<String> department;
}
