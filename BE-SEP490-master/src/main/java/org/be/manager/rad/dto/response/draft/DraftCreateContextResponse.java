package org.be.manager.rad.dto.response.draft;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.rad.dto.response.drawing.DrawingSummaryDto;

import java.util.List;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class DraftCreateContextResponse {
    private List<DrawingSummaryDto> drawingList;
}
