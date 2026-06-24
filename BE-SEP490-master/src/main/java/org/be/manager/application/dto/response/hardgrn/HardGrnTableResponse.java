package org.be.manager.application.dto.response.hardgrn;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class HardGrnTableResponse {
    private List<HardGrnTableDto> hardGrnList;
    private HardGrnTablePerms perms;
}
