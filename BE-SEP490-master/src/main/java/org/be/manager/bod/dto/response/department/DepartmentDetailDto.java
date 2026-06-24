package org.be.manager.bod.dto.response.department;

import lombok.*;
import org.be.manager.enums.DepartmentStatus;

import java.util.List;
import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class DepartmentDetailDto {
    private UUID id;
    private String departmentCode;
    private String departmentName;
    private String departmentDescription;
    private DepartmentStatus departmentStatus;
    private String hodName;
    private List<DepartmentWorkingUserResponse> workingUsers;

    public DepartmentDetailDto(
            UUID id,
            String departmentCode,
            String departmentName,
            String departmentDescription,
            DepartmentStatus departmentStatus,
            String hodName
    ) {
        this.id = id;
        this.departmentCode = departmentCode;
        this.departmentName = departmentName;
        this.departmentDescription = departmentDescription;
        this.departmentStatus = departmentStatus;
        this.hodName = hodName;
    }
}
