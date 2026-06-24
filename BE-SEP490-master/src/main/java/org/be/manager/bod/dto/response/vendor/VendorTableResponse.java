package org.be.manager.bod.dto.response.vendor;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.shared.dto.response.PageListResponse;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class VendorTableResponse {
    private PageListResponse<VendorTableDto> page;
    private VendorTablePerms perms;
}
