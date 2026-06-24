package org.be.manager.rad.dto.response.sketch;

import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@AllArgsConstructor
@NoArgsConstructor
@Data
public class TechnicalSketchTableResponse {
    private List<TechnicalSketchTableDto> technicalSketchList;
    private TechnicalSketchTablePerms perms;
}
