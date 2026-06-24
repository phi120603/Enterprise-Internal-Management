
package org.be.manager.application.dto.request.proposal;

import lombok.*;
import org.be.manager.enums.ProposalType;


@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
@Data
public class CreateProposalRequest {
    private String title;
    private String proposalDescription;
    private ProposalType proposalType;
}
