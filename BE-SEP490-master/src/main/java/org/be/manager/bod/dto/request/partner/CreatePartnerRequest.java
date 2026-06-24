package org.be.manager.bod.dto.request.partner;

import lombok.*;
import org.be.manager.enums.PartyStatus;
import org.be.manager.enums.PartyType;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class CreatePartnerRequest {

    private String partyName;
    private String partyEmail;
    private String partyNumberPhone;
    private String partyAddress;
    private PartyType partyType;
    private PartyStatus partyStatus;
    private String description;
}
