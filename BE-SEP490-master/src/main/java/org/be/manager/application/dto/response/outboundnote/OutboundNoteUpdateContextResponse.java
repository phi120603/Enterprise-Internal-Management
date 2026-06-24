package org.be.manager.application.dto.response.outboundnote;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.application.dto.response.hardgrn.HardGrnDetailDto;
import org.be.manager.application.dto.response.qc.QcDetailDto;
import org.be.manager.inventory.dto.response.item.ItemTableDto;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchDetailDto;

import java.util.List;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class OutboundNoteUpdateContextResponse {
    private OutboundNoteDetailDto outboundNote;
    private HardGrnDetailDto hardGrn;
    private QcDetailDto qc;
    private TechnicalSketchDetailDto sketch;

    private List<ItemTableDto> productList;
    private List<ItemTableDto> sampleProductList;
    private List<ItemTableDto> materialList;
    private List<ItemTableDto> sampleMaterialList;
}
