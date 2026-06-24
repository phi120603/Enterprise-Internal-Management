package org.be.manager.bod.dto.response.department;

import lombok.*;
import org.be.manager.enums.UserStatus;

import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class DepartmentWorkingUserResponse {
    private UUID id;
    private String fullName;
    private UserStatus userStatus;

    private UUID departmentId;
    private String departmentName;
    private UUID roleId;
    private String roleName;
}
