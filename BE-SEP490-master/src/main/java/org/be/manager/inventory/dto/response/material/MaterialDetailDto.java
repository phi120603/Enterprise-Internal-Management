package org.be.manager.inventory.dto.response.material;

import lombok.*;
import org.be.manager.enums.ItemStatus;

import java.util.Date;

// UNUSED — This feature is not in use
@NoArgsConstructor
@AllArgsConstructor
@Data
public class MaterialDetailDto {
    private String nameMaterial;
    private double quantity;
    private ItemStatus status;
    private Date creatAt;
}
