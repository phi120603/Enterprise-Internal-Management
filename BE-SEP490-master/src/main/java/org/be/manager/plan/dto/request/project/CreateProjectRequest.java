package org.be.manager.plan.dto.request.project;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class CreateProjectRequest {
    private String projectName;
    private String projectDescription;
}
