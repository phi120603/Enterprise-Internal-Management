package org.be.manager.bod.dto.response.department;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DepartmentTablePerms {
    private boolean canViewOnlyOwnDepartment;
    private UUID ownDepartmentId;

    private boolean canViewDetail;
    private boolean canCreate;
}
