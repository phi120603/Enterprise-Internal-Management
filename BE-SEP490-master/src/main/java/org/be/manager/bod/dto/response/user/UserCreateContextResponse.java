package org.be.manager.bod.dto.response.user;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.bod.dto.response.department.DepartmentSummaryDto;
import org.be.manager.bod.dto.response.role.RoleResponse;

import java.util.List;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class UserCreateContextResponse {
    private List<DepartmentSummaryDto> departmentList;
    private List<RoleResponse> roleList;
    private boolean createScopeOwnDepartmentOnly;
}
