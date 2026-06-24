package org.be.manager.inventory.dto.request.item;

import lombok.*;

@NoArgsConstructor
@AllArgsConstructor
@Data
@Builder
public class CreateItemRequest {
    private String itemName;
    private String itemCategory;
    private String itemType;
    private String itemPurpose;
    private String itemDescription;
    private Double price;
    private Integer quantity;
    private String warehouseId;
}