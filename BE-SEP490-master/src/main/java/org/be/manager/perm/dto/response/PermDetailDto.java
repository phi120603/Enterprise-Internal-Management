package org.be.manager.perm.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.enums.CodeRole;

import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PermDetailDto {
    private UUID id;
    private UUID departmentId;
    private String departmentName;
    private UUID roleId;
    private String roleName;
    private CodeRole codeRole;
    private boolean permit;
}
