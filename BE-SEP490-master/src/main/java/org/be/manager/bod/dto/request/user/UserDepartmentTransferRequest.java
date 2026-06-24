package org.be.manager.bod.dto.request.user;

import lombok.*;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class UserDepartmentTransferRequest {
    private String departmentCode;
    private String roleCode;
}
