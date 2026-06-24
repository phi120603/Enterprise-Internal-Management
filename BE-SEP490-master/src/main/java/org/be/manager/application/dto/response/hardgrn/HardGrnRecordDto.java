package org.be.manager.application.dto.response.hardgrn;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class HardGrnRecordDto {
    private UUID recordId;
    private String recordTitle;
    private String itemCategory;
    private HardGrnSketchDto sketch;
    private HardGrnVendorDto vendor;
}
