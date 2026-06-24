package org.be.manager.application.dto.response.record;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import org.be.manager.application.dto.response.outboundnote.OutboundNoteSummaryDto;
import org.be.manager.bod.dto.response.vendor.VendorSummaryDto;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchSummaryDto;

import java.util.List;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class RecordCreateContextResponse {
    private List<TechnicalSketchSummaryDto> sketchList;

    private List<OutboundNoteSummaryDto> materialOutboundNoteList;
    private List<OutboundNoteSummaryDto> testMaterialOutboundNoteList;

    private List<VendorSummaryDto> subcontractorVendorList;
    private List<VendorSummaryDto> supplierVendorList;

    private boolean canCreateForRawMaterial;
    private boolean canCreateForFinishedProduct;
}
