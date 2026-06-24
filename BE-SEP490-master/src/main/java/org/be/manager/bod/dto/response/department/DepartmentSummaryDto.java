package org.be.manager.bod.dto.response.department;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class DepartmentSummaryDto {
    private UUID departmentId;
    private String departmentName;
    private String departmentCode;
}
