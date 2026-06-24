package org.be.manager.bod.dto.response.user;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserTablePerms {
    private boolean canViewDetail;
    private boolean canCreate;
}
