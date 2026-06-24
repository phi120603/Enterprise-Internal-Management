package org.be.manager.rad.dto.request.draft;

import lombok.*;



@NoArgsConstructor
@AllArgsConstructor
@Data
public class UpdateDraftRequest {
    private String draftName;
    private String draftDescription;
}
