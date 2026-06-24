package org.be.manager.application.dto.response.record;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.application.dto.response.application.ApplicationDto;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchSummaryDto;
import org.be.manager.shared.dto.response.UserResponse;

import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class RecordTableDto {
    private UUID id;
    private String name;
    private String createdAt;
    private UserResponse createdBy;
    private String type;
    private String itemCategory;
    private RecordVendorResponse vendor;
    private TechnicalSketchSummaryDto technicalSketch;
    private ApplicationDto application;
    private boolean isSoftGrnCreated;
}
