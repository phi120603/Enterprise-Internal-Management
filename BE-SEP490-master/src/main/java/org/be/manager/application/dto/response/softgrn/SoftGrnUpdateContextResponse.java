package org.be.manager.application.dto.response.softgrn;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.application.dto.response.record.RecordDetailDto;
import org.be.manager.application.dto.response.replacementorder.ReplacementOrderDetailDto;
import org.be.manager.inventory.dto.response.item.ItemTableDto;
import org.be.manager.inventory.dto.response.warehouse.WarehouseSummaryDto;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchDetailResponse;

import java.util.List;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class SoftGrnUpdateContextResponse {
    private SoftGrnDetailDto softGrn;
    private RecordDetailDto record;
    private ReplacementOrderDetailDto replacementOrder;
    private TechnicalSketchDetailResponse sketch;

    private List<WarehouseSummaryDto> productWarehouseList;
    private List<WarehouseSummaryDto> materialWarehouseList;

    private List<ItemTableDto> productList;
    private List<ItemTableDto> materialList;

    private boolean isMadeFromRecord;
    private boolean isMadeFromReplacementOrder;
}