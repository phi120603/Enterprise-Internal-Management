package org.be.manager.bod.dto.response.department;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class DepartmentUpdateContextResponse {
    private DepartmentDetailDto department;
    private boolean canUpdateStatus;
    private boolean isPermittedToUpdateStatus;
    private boolean isDepartmentNotEmpty;
}