package org.be.manager.perm.service.interfaces;

import org.be.manager.perm.dto.response.perm.PermTablePerms;

import java.util.UUID;

public interface IPermManagementPermService {
    PermTablePerms buildPermTablePerms();
    void checkPermListView();
    void checkPermDetailAccess(UUID permId);
    void checkPermUpdateAccess(UUID permId);
}
