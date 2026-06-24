package org.be.manager.bod.dto.request.department;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class CreateDepartmentRequest {
    private String departmentName;
    private String departmentCode;
    private String departmentDescription;
}
