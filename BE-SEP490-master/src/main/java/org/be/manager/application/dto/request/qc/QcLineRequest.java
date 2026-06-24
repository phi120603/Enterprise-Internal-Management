package org.be.manager.application.dto.request.qc;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class QcLineRequest {
    private UUID itemId;
    @NotBlank
    private String code;
    @NotBlank
    private String name;
    @NotBlank
    private String skuCode;
    @NotNull
    private Integer importedQuantity;
    @NotNull
    private Integer passedQuantity;
    @NotNull
    private Integer failedQuantity;
    private UUID warehouseId;
    @NotBlank
    private String itemCategory;
    private String note;
    private UUID fabricCategorySketchId;
    private UUID sketchId;
}
