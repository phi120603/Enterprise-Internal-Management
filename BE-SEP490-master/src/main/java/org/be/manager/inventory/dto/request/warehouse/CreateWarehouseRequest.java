package org.be.manager.inventory.dto.request.warehouse;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class CreateWarehouseRequest {
    @NotBlank private String name;
    private String description;
}