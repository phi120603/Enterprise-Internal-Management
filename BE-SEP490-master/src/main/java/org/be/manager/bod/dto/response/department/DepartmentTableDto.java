package org.be.manager.bod.dto.response.department;

import lombok.*;
import org.be.manager.enums.DepartmentStatus;

import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class DepartmentTableDto {
    private UUID id;
    private String departmentName;
    private String departmentCode;
    private String departmentDescription;
    private DepartmentStatus departmentStatus;
}
