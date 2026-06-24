package org.be.manager.application.dto.response.outboundnote;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.application.dto.response.hardgrn.HardGrnSummaryDto;
import org.be.manager.application.dto.response.qc.QcSummaryDto;
import org.be.manager.inventory.dto.response.item.ItemTableDto;

import java.util.List;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class OutboundNoteCreateContextResponse {
    private List<QcSummaryDto> qcList;
    private List<HardGrnSummaryDto> hardGrnList;
    
    private List<ItemTableDto> productList;
    private List<ItemTableDto> sampleProductList;
    private List<ItemTableDto> materialList;
    private List<ItemTableDto> sampleMaterialList;
}
