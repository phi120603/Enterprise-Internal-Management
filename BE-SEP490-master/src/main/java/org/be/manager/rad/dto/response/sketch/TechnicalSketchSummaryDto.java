package org.be.manager.rad.dto.response.sketch;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.enums.SketchStatus;

import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class TechnicalSketchSummaryDto {
    private UUID sketchId;
    private String sketchName;
    private SketchStatus sketchStatus;
    private String type;
}
