package org.be.manager.bod.dto.response.vendor;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

import org.be.manager.enums.PartyType;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class VendorSummaryDto {
    private UUID vendorId;
    private PartyType vendorType;
    private String vendorName;
}
