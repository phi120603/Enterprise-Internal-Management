package org.be.manager.inventory.dto.response.warehouse;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.enums.WarehouseType;

import java.util.UUID;

/** Khớp FE {@code WarehouseTableDto}. */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class WarehouseTableDto {
    private UUID id;
    private String name;
    private String createdAt;
    private String description;
    private WarehouseType warehouseType;
}
