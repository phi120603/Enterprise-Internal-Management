package org.be.manager.application.dto.response.outboundnote;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.enums.ItemCategory;

import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class OutboundNoteItemDto {
    private UUID id;
    private int exportedQuantity;
    private int oldQuantity;
    private OutboundNoteItem item;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class OutboundNoteItem {
        private UUID itemId;
        private String imageUrl;
        private String code;
        private String name;
        private String skuCode;
        private ItemCategory itemCategory;
        private OutboundNoteWarehouse warehouse;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class OutboundNoteWarehouse {
        private UUID warehouseId;
        private String warehouseName;
    }
}
