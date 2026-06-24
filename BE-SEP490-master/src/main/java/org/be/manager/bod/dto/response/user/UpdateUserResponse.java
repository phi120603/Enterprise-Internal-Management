package org.be.manager.bod.dto.response.user;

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
public class UpdateUserResponse extends CreateUpdateResponse {
    private Boolean statusUpdateApplied;
    private String statusWarningCode;
    private String statusWarningMessage;

    public UpdateUserResponse(UUID id) {
        super(id);
    }
}
