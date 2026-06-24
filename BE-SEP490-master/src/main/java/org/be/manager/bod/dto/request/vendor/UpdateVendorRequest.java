package org.be.manager.bod.dto.request.vendor;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;

/**
 * Body PUT {@code /api/auth/bod/updatevendor/{id}} — khớp {@code VendorUpdateDto} FE.
 */
@NoArgsConstructor
@AllArgsConstructor
@Data
public class UpdateVendorRequest {
    @NotBlank
    private String name;
    @NotBlank
    private String address;
    private String description;
    @NotBlank
    private String phone;
    /** ACTIVE | INACTIVE */
    @NotNull
    private String status;
    private boolean isUpdatingStatus;
}
