package org.be.manager.inventory.dto.response.item;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.UUID;

/** Khớp FE {@code ItemDetailDto} — {@code vendorSources} có thể rỗng. */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ItemDetailDto {
    private UUID id;
    private String imageUrl;
    private String code;
    private String name;
    private String skuCode;
    private String actualDescription;
    private int quantity;
    private int sampleQuantity;
    private double weightedAverage;
    private ItemTableDto.ItemWarehouseDto warehouse;
    private String itemCategory;
    private String itemStatus;
    private String lastUpdatedAt;
    private List<ItemVendorSourceDto> vendorSources;
    private List<ItemVendorSourceDto> sampleVendorSources;
    private List<ItemOutboundDto> itemOutboundResponses;
    private List<ItemOutboundDto> sampleItemOutboundResponses;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ItemVendorSourceDto {
        private ItemVendorRefDto vendor;
        private double price;
        private int importedQuantity;
        private String deliveryDate;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ItemVendorRefDto {
        /** UUID nhà cung cấp / đối tác (khớp FE khi map sang string). */
        private String vendorId;
        private String vendorName;
        private String vendorType;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ItemOutboundDto {
        private ItemOutboundNoteDto outboundNote;
        private int exportQuantity;
        private String createAt;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ItemOutboundNoteDto {
        private UUID outboundNoteId;
        private String outboundNoteTitle;
    }
}
