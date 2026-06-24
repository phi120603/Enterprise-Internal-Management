package org.be.manager.perm.service.interfaces;

import org.be.manager.perm.dto.request.UpdatePermRequest;
import org.be.manager.perm.dto.response.PermDetailResponse;
import org.be.manager.perm.dto.response.PermTableResponse;

import java.util.UUID;

public interface IPermManagementService {
    PermTableResponse getPermTable();
    PermDetailResponse getPermDetail(UUID permId);
    void updatePerm(UUID permId, UpdatePermRequest request);
}
