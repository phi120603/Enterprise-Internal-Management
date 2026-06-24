package org.be.manager.rad.dto.response.sketch;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.rad.dto.response.fabric.FabricCategoryTableDto;

import java.util.List;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class TechnicalSketchUpdateContextResponse {
    private TechnicalSketchDetailDto sketch;
    private List<FabricCategoryTableDto> fabricList;
}