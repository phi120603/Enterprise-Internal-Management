package org.be.manager.bod.service.impl.role;

import lombok.RequiredArgsConstructor;
import org.be.manager.bod.dto.response.role.RoleResponse;
import org.be.manager.bod.service.interfaces.role.IRoleDomainService;
import org.be.manager.bod.service.interfaces.role.IRolePermService;
import org.be.manager.bod.service.interfaces.role.IRoleService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class RoleService implements IRoleService {

    private final IRoleDomainService roleDomainService;
    private final IRolePermService rolePermService;

    @Override
    public List<RoleResponse> getAllRoles() {
        rolePermService.checkList();
        return roleDomainService.getAllRoles();
    }
}