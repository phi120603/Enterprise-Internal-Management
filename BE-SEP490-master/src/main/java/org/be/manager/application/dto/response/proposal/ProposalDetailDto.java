package org.be.manager.application.dto.response.proposal;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.application.dto.response.application.ApplicationDto;
import org.be.manager.enums.ProposalType;

import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProposalDetailDto {
    private UUID id;
    private String proposalDescription;
    private ProposalType proposalType;
    private UUID draftId;
    private UUID technicalSketchId;
    private ApplicationDto application;
}
