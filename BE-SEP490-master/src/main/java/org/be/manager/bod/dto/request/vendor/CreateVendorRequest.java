package org.be.manager.bod.dto.request.vendor;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;

/**
 * Body POST {@code /api/auth/bod/createvendor} — khớp {@code VendorCreateDto} FE.
 */
@NoArgsConstructor
@AllArgsConstructor
@Data
public class CreateVendorRequest {
    @NotBlank
    private String name;
    @NotBlank
    private String address;
    private String description;
    @NotBlank
    private String phone;
    /** SUBCONTRACTOR | SUPPLIER */
    @NotNull
    private String type;
}
