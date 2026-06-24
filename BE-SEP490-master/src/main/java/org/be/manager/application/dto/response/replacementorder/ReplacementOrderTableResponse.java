package org.be.manager.application.dto.response.replacementorder;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ReplacementOrderTableResponse {
    private List<ReplacementOrderTableDto> replacementOrderList;
    private ReplacementOrderTablePerms perms;
}
