package org.be.manager.bod.dto.request.department;

import lombok.*;
import org.be.manager.enums.DepartmentStatus;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class UpdateDepartmentRequest {
    private String departmentName;
    private String departmentDescription;
    private DepartmentStatus departmentStatus;
    private boolean isUpdatingStatus;
}
