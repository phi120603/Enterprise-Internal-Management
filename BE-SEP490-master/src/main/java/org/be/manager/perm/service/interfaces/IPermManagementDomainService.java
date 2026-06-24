package org.be.manager.perm.service.interfaces;

import org.be.manager.entity.Department;
import org.be.manager.perm.dto.request.UpdatePermItemDto;
import org.be.manager.perm.dto.response.PermDetailDto;
import org.be.manager.perm.dto.response.PermTableDto;

import java.util.List;
import java.util.UUID;

public interface IPermManagementDomainService {
    List<PermTableDto> getAllPermissions();
    List<PermDetailDto> getPermDetails(UUID permId);
    void updatePerm(UUID permId, String description, List<UpdatePermItemDto> permList);
    void seedForDepartment(Department department);
}
