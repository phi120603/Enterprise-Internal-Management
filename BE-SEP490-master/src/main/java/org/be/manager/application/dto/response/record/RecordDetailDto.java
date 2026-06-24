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
public class RecordDetailDto {
    private UUID id;
    private String name;
    private String createdAt;
    private UserResponse createdBy;
    private String type;
    private String itemCategory;
    private RecordVendorResponse vendor;
    private TechnicalSketchSummaryDto technicalSketch;
    private ApplicationDto application;
    private double paymentAmount;
    private String imageUrl;

    public static RecordDetailDto from(RecordTableDto table, double paymentAmount) {
        RecordDetailDto d = new RecordDetailDto();
        d.setId(table.getId());
        d.setName(table.getName());
        d.setCreatedAt(table.getCreatedAt());
        d.setCreatedBy(table.getCreatedBy());
        d.setType(table.getType());
        d.setItemCategory(table.getItemCategory());
        d.setVendor(table.getVendor());
        d.setTechnicalSketch(table.getTechnicalSketch());
        d.setApplication(table.getApplication());
        d.setPaymentAmount(paymentAmount);
        return d;
    }
}
