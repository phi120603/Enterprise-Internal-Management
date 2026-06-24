package org.be.manager.rad.dto.response.sketch;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.rad.dto.response.draft.DraftSummaryDto;
import org.be.manager.rad.dto.response.fabric.FabricCategoryTableDto;

import java.util.List;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class TechnicalSketchCreateContextResponse {
    private List<DraftSummaryDto> draftList;
    private List<FabricCategoryTableDto> fabricList;
}
