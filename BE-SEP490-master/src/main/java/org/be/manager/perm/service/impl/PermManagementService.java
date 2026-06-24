package org.be.manager.perm.service.impl;

import lombok.RequiredArgsConstructor;
import org.be.manager.enums.CodeRole;
import org.be.manager.perm.dto.request.UpdatePermRequest;
import org.be.manager.perm.dto.response.PermDetailDto;
import org.be.manager.perm.dto.response.PermDetailResponse;
import org.be.manager.perm.dto.response.PermTableDto;
import org.be.manager.perm.dto.response.PermTableResponse;
import org.be.manager.perm.dto.response.perm.PermTablePerms;
import org.be.manager.perm.service.interfaces.IPermManagementDomainService;

import java.util.List;
import org.be.manager.perm.service.interfaces.IPermManagementPermService;
import org.be.manager.perm.service.interfaces.IPermManagementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class PermManagementService implements IPermManagementService {

    @Autowired
    private IPermManagementDomainService permManagementDomainService;

    @Autowired
    private IPermManagementPermService permManagementPermService;

    @Override
    public PermTableResponse getPermTable() {
        permManagementPermService.checkPermListView();
        PermTablePerms perms = permManagementPermService.buildPermTablePerms();
        List<PermTableDto> filtered = permManagementDomainService.getAllPermissions().stream()
                .filter(p -> !p.isAdminPermission() || perms.isCanViewAdminPermission())
                .toList();
        return new PermTableResponse(filtered, perms);
    }

    @Override
    public PermDetailResponse getPermDetail(UUID permId) {
        permManagementPermService.checkPermDetailAccess(permId);
        PermTablePerms perms = permManagementPermService.buildPermTablePerms();
        List<PermDetailDto> filtered = permManagementDomainService.getPermDetails(permId).stream()
                .filter(d -> (d.getCodeRole() != CodeRole.ROLE_ADMIN && perms.isCanViewPermission())
                          || (d.getCodeRole() == CodeRole.ROLE_ADMIN  && perms.isCanViewAdminPermission()))
                .toList();
        return new PermDetailResponse(permId, filtered);
    }

    @Override
    public void updatePerm(UUID permId, UpdatePermRequest request) {
        permManagementPermService.checkPermUpdateAccess(permId);
        permManagementDomainService.updatePerm(permId, request.getDescription(), request.getPermList());
    }
}
