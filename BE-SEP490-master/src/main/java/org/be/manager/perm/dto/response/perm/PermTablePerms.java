package org.be.manager.perm.dto.response.perm;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PermTablePerms {
    private boolean canViewPermission;
    private boolean canUpdatePermission;
    private boolean canViewAdminPermission;
    private boolean canUpdateAdminPermission;
}
