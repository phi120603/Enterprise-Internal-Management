package org.be.manager.inventory.dto.response.item;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

/**
 * Khớp FE {@code ItemTableDto}: {@code itemCategory} = MATERIAL | PRODUCT, {@code itemStatus} = ACTIVE | …
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ItemTableDto {
    private UUID id;
    private String imageUrl;
    private String code;
    private String name;
    private String skuCode;
    private String actualDescription;
    private int quantity;
    private int sampleQuantity;
    private double weightedAverage;
    private ItemWarehouseDto warehouse;
    private String itemCategory;
    private String itemStatus;
    private String lastUpdatedAt;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ItemWarehouseDto {
        private String warehouseId;
        private String warehouseName;
    }
}
