package org.be.manager.application.dto.response.softgrn;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.application.dto.response.record.RecordSummaryDto;
import org.be.manager.application.dto.response.replacementorder.ReplacementOrderSummaryDto;
import org.be.manager.inventory.dto.response.item.ItemTableDto;
import org.be.manager.inventory.dto.response.warehouse.WarehouseSummaryDto;

import java.util.List;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class SoftGrnCreateContextResponse {
    private List<RecordSummaryDto> recordList;
    private List<ReplacementOrderSummaryDto> replacementOrderList;

    private List<WarehouseSummaryDto> productWarehouseList;
    private List<WarehouseSummaryDto> materialWarehouseList;

    private List<ItemTableDto> productList;
    private List<ItemTableDto> materialList;
}
