package org.be.manager.bod.dto.response.vendor;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;
import org.be.manager.shared.dto.response.CreateUpdateResponse;

import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = true)
public class UpdateVendorResponse extends CreateUpdateResponse {
    private Boolean statusUpdateApplied;
    private String statusWarningCode;
    private String statusWarningMessage;

    public UpdateVendorResponse(UUID id) {
        super(id);
    }
}
