package org.be.manager.application.dto.request.replacementorder;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class UpdateReplacementOrderRequest {
    @NotBlank
    private String title;
}
