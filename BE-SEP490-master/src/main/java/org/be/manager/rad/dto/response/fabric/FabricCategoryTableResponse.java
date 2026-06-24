package org.be.manager.rad.dto.response.fabric;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@AllArgsConstructor
@NoArgsConstructor
@Data
public class FabricCategoryTableResponse {
    private List<FabricCategoryTableDto> fabricCategoryList;
    private FabricCategoryTablePerms perms;
}
