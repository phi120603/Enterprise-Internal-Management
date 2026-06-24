package org.be.manager.application.dto.response.qc;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class QcRecordDto {
    private String recordId;
    private String recordTitle;
    private String itemCategory;
    private QcSketchDto sketch;
    private QcVendorDto vendor;
}
