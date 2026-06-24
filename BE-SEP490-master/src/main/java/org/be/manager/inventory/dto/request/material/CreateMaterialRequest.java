package org.be.manager.inventory.dto.request.material;

import lombok.*;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class CreateMaterialRequest {
    private String itemName;
    private String itemCategory;
    private String itemType;
    private String itemPurpose;
    private String itemDescription;
    private Double price;
    private Integer quantity;
    private String warehouseId;
}