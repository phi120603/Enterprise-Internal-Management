package org.be.manager.perm.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.enums.PermissionType;

import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PermTableDto {
    private UUID id;
    private String name;
    private String description;
    private boolean adminPermission;
    private PermissionType permissionType;
}
