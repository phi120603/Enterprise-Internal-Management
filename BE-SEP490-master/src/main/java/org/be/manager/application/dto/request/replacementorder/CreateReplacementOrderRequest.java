package org.be.manager.application.dto.request.replacementorder;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.util.UUID;

@Data
public class CreateReplacementOrderRequest {
    @NotBlank private String title;

    @NotNull private UUID softGrnId;
}
