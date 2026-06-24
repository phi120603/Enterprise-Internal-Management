package org.be.manager.inventory.dto.response.warehouse;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.enums.WarehouseType;
import org.be.manager.inventory.dto.response.item.ItemDetailDto;

import java.util.List;
import java.util.UUID;

/** Khớp FE {@code WarehouseDetailDto}. */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class WarehouseDetailDto {
    private UUID id;
    private String name;
    private String createdAt;
    private String description;
    private WarehouseType warehouseType;
    private List<ItemDetailDto> items;
}
