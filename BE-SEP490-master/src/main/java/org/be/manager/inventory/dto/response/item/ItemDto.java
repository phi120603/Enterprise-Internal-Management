package org.be.manager.inventory.dto.response.item;

import lombok.*;

import java.util.Date;
import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@Data
@Builder
public class ItemDto {
    private UUID id;
    private String itemName;
    private String itemCode;
    private String skuCode;
    private String itemCategory;
    private String itemPurpose;
    private String itemDescription;
    private String itemStatus;
    private String imageUrl;
    private Double price;
    private Date createdAt;
}
