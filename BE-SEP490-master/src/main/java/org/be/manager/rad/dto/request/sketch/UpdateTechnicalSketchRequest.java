package org.be.manager.rad.dto.request.sketch;

import lombok.*;

import java.util.List;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class UpdateTechnicalSketchRequest {
    private String technicalSketchName;
    private String technicalSketchType;
    private String qualify;
    private String note;
    private List<TechnicalSketchFabricRequest> fabrics;
}
