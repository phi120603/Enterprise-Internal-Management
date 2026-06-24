package org.be.manager.rad.dto.response;

import lombok.*;

@AllArgsConstructor
@NoArgsConstructor
@Data
public class MaterialPlanResponse {
    private String fabricName;
    private Double quantityPerUnit;
    private Integer planQuantity;
    private Double wasteRate;
    private Double totalQuantity;
    private String unit;
}