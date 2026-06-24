package org.be.manager.rad.dto.request.draft;

import lombok.*;

import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class CreateDraftRequest {
    private UUID drawingId;
    private String draftName;
    private String draftDescription;
}
