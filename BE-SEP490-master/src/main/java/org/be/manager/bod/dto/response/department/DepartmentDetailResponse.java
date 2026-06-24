package org.be.manager.bod.dto.response.department;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DepartmentDetailResponse {
    private DepartmentDetailDto department;
    private DepartmentDetailPerms perms;
}
