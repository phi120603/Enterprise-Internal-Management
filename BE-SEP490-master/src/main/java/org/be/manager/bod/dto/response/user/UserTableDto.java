package org.be.manager.bod.dto.response.user;

import lombok.*;
import org.be.manager.enums.CodeRole;
import org.be.manager.enums.UserStatus;

import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class UserTableDto {
    private UUID id;
    private String fullName;
    private UserStatus userStatus;

    private UUID departmentId;
    private String departmentName;
    private String departmentCode;
    private UUID roleId;
    private String roleName;
    private CodeRole roleCode;
}
