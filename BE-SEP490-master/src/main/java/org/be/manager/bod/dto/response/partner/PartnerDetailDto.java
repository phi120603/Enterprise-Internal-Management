package org.be.manager.bod.dto.response.partner;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.enums.PartyStatus;
import org.be.manager.enums.PartyType;

import java.time.LocalDate;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PartnerDetailDto {
    private UUID id;
    private String partyName;
    private String partyEmail;
    private String partyNumberPhone;
    private String partyAddress;
    private PartyType partyType;
    private PartyStatus partyStatus;
    private LocalDate createAt;
    private String description;
}
