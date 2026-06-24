package org.be.manager.rad.dto.response.fabric;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class FabricCategorySketchResponse {
    private Double quantity;
    private String unit;
    private String note;
    private UUID technicalSketchId;
    private String technicalSketchName;
    private String technicalSketchType;
    private String qualify;
}
