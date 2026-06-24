package org.be.manager.application.dto.response.record;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class RecordVendorResponse {
    /** Empty string when unknown / no linked vendor (matches FE VendorDetailDto). */
    private String id;
    private String name;
    private String address;
    private String description;
    private String phone;
    private String type;
    private String status;
    private String createdAt;
}
