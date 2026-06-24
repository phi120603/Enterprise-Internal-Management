package org.be.manager.application.dto.request.record;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.enums.ItemCategory;

import java.math.BigDecimal;
import java.util.UUID;

/**
 * Matches FE {@code RecordCreateDto}: type CONTRACT|QTTU, itemCategory PRODUCT|MATERIAL, etc.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class CreateRecordRequest {

    @NotBlank
    private String type;

    @NotBlank
    private String name;

    @NotNull
    private ItemCategory itemCategory;

    @Valid
    @NotNull
    private RecordVendorRequest vendor;

    @NotNull
    private UUID technicalSketchId;

    private BigDecimal paymentAmount;

    private UUID outboundNoteId;
}
