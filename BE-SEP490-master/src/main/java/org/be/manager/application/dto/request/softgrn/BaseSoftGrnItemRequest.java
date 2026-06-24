package org.be.manager.application.dto.request.softgrn;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.enums.ItemCategory;

import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class BaseSoftGrnItemRequest {
    private UUID itemId;

    @NotBlank private String code;

    @NotBlank private String name;

    @NotBlank private String skuCode;

    @NotNull @PositiveOrZero private Integer importedQuantity;

    /** Đơn giá nhập kho cho dòng hàng (dùng tính bình quân gia quyền). */
    @NotNull @PositiveOrZero private Double unitPrice;

    private UUID warehouseId;

    private ItemCategory itemCategory;

    private UUID fabricCategorySketchId;

    private UUID sketchId;
}