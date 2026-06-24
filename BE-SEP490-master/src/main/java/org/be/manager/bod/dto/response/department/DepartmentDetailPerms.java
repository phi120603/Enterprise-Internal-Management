package org.be.manager.bod.dto.response.department;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DepartmentDetailPerms {
    private boolean canUpdate;
    private boolean canViewUserDetail;
}
