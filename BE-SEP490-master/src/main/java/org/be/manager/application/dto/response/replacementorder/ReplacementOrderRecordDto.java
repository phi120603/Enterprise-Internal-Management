package org.be.manager.application.dto.response.replacementorder;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ReplacementOrderRecordDto {
    private UUID recordId;
    private String recordTitle;
    private String itemCategory;
    private ReplacementOrderSketchDto sketch;
    private ReplacementOrderVendorDto vendor;
}
