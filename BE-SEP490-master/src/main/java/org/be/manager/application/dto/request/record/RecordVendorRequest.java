package org.be.manager.application.dto.request.record;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Matches FE {@code RecordVendorCreateDto}: optional id, vendor fields, type SUBCONTRACTOR | SUPPLIER.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class RecordVendorRequest {
    private String id;
    private String name;
    private String address;
    private String description;
    private String phone;
    private String type;
}
