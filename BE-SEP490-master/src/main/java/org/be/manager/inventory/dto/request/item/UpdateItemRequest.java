package org.be.manager.inventory.dto.request.item;

import lombok.*;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class UpdateItemRequest {
    private String name;
    private String code;
    private String skuCode;
    private String actualDescription;
}