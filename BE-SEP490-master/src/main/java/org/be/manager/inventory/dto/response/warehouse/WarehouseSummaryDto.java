package org.be.manager.inventory.dto.response.warehouse;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.enums.WarehouseType;

import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class WarehouseSummaryDto {
    private UUID warehouseId;
    private String warehouseName;
    private WarehouseType warehouseType;
}
