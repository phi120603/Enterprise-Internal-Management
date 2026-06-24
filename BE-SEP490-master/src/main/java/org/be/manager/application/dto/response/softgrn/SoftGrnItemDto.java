package org.be.manager.application.dto.response.softgrn;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SoftGrnItemDto {
    private UUID itemId;
    private String imageUrl;
    private String code;
    private String name;
    private String skuCode;
    private int importedQuantity;
    private int passedQuantity;
    private int failedQuantity;
    private double unitPrice;
    private SgiWarehouse warehouse;
    private String itemCategory;
    private String note;
    private SgiFabricCategorySketch fabricCategorySketch;
    private SgiSketch sketch;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class SgiWarehouse {
        /** Chuỗi UUID hoặc rỗng — khớp FE {@code SoftItemWarehouseDto.warehouseId}. */
        private String warehouseId;
        private String warehouseName;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class SgiFabricCategorySketch {
        private String fabricCategoryId;
        private String fabricCategoryName;
        private String fabricCategoryQualify;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class SgiSketch {
        private String sketchId;
        private String sketchName;
        private String sketchQualify;
    }
}
