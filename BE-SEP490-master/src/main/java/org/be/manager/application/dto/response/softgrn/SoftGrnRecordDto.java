package org.be.manager.application.dto.response.softgrn;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SoftGrnRecordDto {
    private UUID recordId;
    private String recordTitle;
    private String itemCategory;
    private SoftGrnSketchDto sketch;
    private SoftGrnVendorDto vendor;
    private String paymentAmount;
}
