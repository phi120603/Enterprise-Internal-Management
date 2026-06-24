package org.be.manager.rad.dto.response.sketch;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@AllArgsConstructor
@NoArgsConstructor
@Data
public class TechnicalSketchDetailResponse {
    private TechnicalSketchDetailDto technicalSketch;
    private TechnicalSketchDetailPerms perms;
}
