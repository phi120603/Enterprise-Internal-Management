package org.be.manager.plan.dto.response.project;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class ProjectTableResponse {
    private List<ProjectTableDto> projectList;
    private ProjectTablePerms perms;
}
