package org.be.manager.inventory.dto.response.item;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class ItemSelectionListsDto {
    private List<ItemTableDto> productList;
    private List<ItemTableDto> materialList;
}