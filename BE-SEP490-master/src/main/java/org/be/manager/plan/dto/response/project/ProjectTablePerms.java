package org.be.manager.plan.dto.response.project;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProjectTablePerms {
    private boolean canViewProjectDetail;
    private boolean canCreateProject;
}
