package org.be.manager.rad.dto.response.sketch;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class TechnicalSketchTablePerms {
    private boolean canViewTechnicalSketchDetail;
    private boolean canCreateTechnicalSketch;
}
