package org.be.manager.bod.service.interfaces.user;

import org.be.manager.bod.dto.response.user.UserDetailPerms;
import org.be.manager.bod.dto.response.user.UserTablePerms;

import java.util.UUID;

public interface IManagerUserPermService {
    void checkList();

    void checkGetById(UUID id);

    void checkCreateManagerAccount();

    void checkCreateStaffAccountByManager();

    void checkUpdateUserDetail(UUID id);

    void checkTransferUserDepartment(UUID id);

    UserTablePerms buildListPerms();

    UserDetailPerms buildDetailPerms(UUID targetUserId);

    boolean isOnlyOwnEmployeeView();

    boolean canViewAllAdmin();

    UUID getOwnDepartmentIdForFilter();

    boolean isCreateScopeOwnDeptOnly();

    boolean isCreateAllowBodDept();

    boolean isCreateAllowAdminRole();

    boolean isPermittedToUpdateStatus();

    boolean isOwnAccount(UUID targetUserId);
}