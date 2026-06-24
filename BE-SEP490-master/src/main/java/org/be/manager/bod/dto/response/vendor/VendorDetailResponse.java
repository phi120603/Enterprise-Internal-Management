package org.be.manager.bod.dto.response.vendor;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class VendorDetailResponse {
    private VendorDetailDto vendor;
    private VendorDetailPerms perms;
}
