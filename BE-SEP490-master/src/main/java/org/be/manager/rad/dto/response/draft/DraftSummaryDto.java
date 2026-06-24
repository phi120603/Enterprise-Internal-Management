package org.be.manager.rad.dto.response.draft;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class DraftSummaryDto {
    private UUID draftId;
    private String draftName;
}
