package org.be.manager.bod.dto.response.vendor;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class VendorUpdateContextResponse {
    private VendorDetailDto vendor;
    private boolean canUpdateStatus;
    private boolean isPermittedToUpdateStatus;
    private boolean hasActiveRecords;
}