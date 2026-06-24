package org.be.manager.plan.dto.response.project;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class ProjectUpdateContextResponse {
    private ProjectDetailDto project;
}