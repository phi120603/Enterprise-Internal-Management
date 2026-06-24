package org.be.manager.bod.dto.response.vendor;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.enums.PartyType;

import java.time.LocalDate;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class VendorTableDto {
    private UUID id;
    private String name;
    private String status;
    private PartyType type;
    private String address;
    private String description;
    private String phone;
    private LocalDate createdAt;
}
