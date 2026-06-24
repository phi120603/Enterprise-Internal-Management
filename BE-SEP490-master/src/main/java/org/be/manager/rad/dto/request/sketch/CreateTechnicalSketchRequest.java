package org.be.manager.rad.dto.request.sketch;

import lombok.*;

import java.util.List;
import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class CreateTechnicalSketchRequest {
    private String technicalSketchName;
    private String technicalSketchType;
    private String qualify;
    private String note;
    private UUID draftId;
    private List<TechnicalSketchFabricRequest> fabrics;
}
