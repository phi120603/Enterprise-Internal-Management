package org.be.manager.bod.dto.response.department;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;
import org.be.manager.shared.dto.response.CreateUpdateResponse;

import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = true)
@Data
public class UpdateDepartmentResponse extends CreateUpdateResponse {
    private Boolean statusUpdateApplied;
    private String statusWarningCode;
    private String statusWarningMessage;

    public UpdateDepartmentResponse(UUID id) {
        super(id);
    }
}
