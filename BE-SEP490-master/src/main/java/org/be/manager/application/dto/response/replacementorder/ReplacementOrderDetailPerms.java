package org.be.manager.application.dto.response.replacementorder;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ReplacementOrderDetailPerms {
    private boolean canReview;
    private boolean canUpdate;
}
