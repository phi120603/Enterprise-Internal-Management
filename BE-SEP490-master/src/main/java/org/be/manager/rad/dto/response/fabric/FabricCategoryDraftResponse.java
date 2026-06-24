package org.be.manager.rad.dto.response.fabric;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@AllArgsConstructor
@NoArgsConstructor
@Data
public class FabricCategoryDraftResponse {
    private UUID id;
    private String fabricCategoryName;
    private String fabricCategoryCode;
    private String material;
    private String note;
}
