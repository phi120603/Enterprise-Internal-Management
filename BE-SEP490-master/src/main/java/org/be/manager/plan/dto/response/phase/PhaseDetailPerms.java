package org.be.manager.plan.dto.response.phase;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class PhaseDetailPerms {
    private boolean canUpdatePhase;
    private boolean canCreateTask;
    private boolean canCreateExecution;
    private boolean canViewTaskDetail;
    private boolean canUpdateTask;
}
