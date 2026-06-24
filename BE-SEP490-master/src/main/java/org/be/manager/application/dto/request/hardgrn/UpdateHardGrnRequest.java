package org.be.manager.application.dto.request.hardgrn;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class UpdateHardGrnRequest {
    @NotBlank
    private String title;
}
