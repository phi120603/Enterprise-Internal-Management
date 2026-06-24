package org.be.manager.rad.dto.response.sketch;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class TechnicalSketchFabricResponse {
    private Double quantity;
    private String unit;
    private String note;
    private UUID fabricCategoryId;
    private String fabricCategoryName;
    private String fabricCategoryCode;
    private String material;
    private String qualify;
}
