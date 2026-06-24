package org.be.manager.application.dto.response.application;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ApplicationResponse {
    private List<ApplicationDto> applicationList;
    private ApplicationPerms perms;
}
