package org.be.manager.rad.dto.response.draft;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class DraftUpdateContextResponse {
    private DraftDetailDto draft;
}