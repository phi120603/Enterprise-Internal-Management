package org.be.manager.rad.dto.request.fabric;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class CreateFabricCategoryRequest {
    private String fabricCategoryName;
    private String fabricCategoryCode;
    private String material;
    private String note;
}
