package org.be.manager.bod.service.interfaces.role;

import org.be.manager.bod.dto.response.role.RoleResponse;

import java.util.List;

public interface IRoleDomainService {
    List<RoleResponse> getAllRoles();
}