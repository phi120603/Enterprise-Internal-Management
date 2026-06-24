package org.be.manager.application.dto.response.hardgrn;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class HardGrnSoftItemDto {
    private UUID itemId;
    private String imageUrl;
    private String code;
    private String name;
    private String skuCode;
    private int importedQuantity;
    private int passedQuantity;
    private int failedQuantity;
    private double unitPrice;
    private HardGrnWarehouse warehouse;
    private String itemCategory;
    private String note;
    private HardGrnFabricCategorySketch fabricCategorySketch;
    private HardGrnSketch sketch;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class HardGrnWarehouse {
        private String warehouseId;
        private String warehouseName;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class HardGrnFabricCategorySketch {
        private String fabricCategoryId;
        private String fabricCategoryName;
        private String fabricCategoryQualify;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class HardGrnSketch {
        private String sketchId;
        private String sketchName;
        private String sketchQualify;
    }
}
