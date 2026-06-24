package org.be.manager.bod.dto.response.department;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DepartmentTableResponse {
    private List<DepartmentTableDto> departmentList;
    private DepartmentTablePerms perms;
}
