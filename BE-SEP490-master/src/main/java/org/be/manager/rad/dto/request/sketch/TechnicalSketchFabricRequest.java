package org.be.manager.rad.dto.request.sketch;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class TechnicalSketchFabricRequest {

    private UUID fabricCategoryId;

    private String fabricCategoryName;
    private String fabricCategoryCode;
    private String material;
    private String qualify;
    private String note;

    private Double quantity;
    private String unit;
}
