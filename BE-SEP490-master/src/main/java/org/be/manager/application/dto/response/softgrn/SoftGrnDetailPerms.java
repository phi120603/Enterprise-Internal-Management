package org.be.manager.application.dto.response.softgrn;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SoftGrnDetailPerms {
    private boolean canReview;
    private boolean canUpdate;
}
