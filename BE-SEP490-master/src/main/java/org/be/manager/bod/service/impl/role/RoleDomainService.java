package org.be.manager.bod.service.impl.role;

import lombok.RequiredArgsConstructor;
import org.be.manager.bod.dto.response.role.RoleResponse;
import org.be.manager.bod.service.interfaces.role.IRoleDomainService;
import org.be.manager.security.repository.RoleRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class RoleDomainService implements IRoleDomainService {

    private final RoleRepository roleRepository;

    @Override
    public List<RoleResponse> getAllRoles() {
        return roleRepository.findAll().stream()
                .map(role -> new RoleResponse(role.getId(), role.getRoleName(), role.getCodeRole()))
                .toList();
    }
}