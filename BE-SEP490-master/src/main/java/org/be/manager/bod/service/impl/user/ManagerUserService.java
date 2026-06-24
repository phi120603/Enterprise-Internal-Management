package org.be.manager.bod.service.impl.user;

import lombok.RequiredArgsConstructor;
import org.be.manager.bod.dto.request.user.CreateUserRequest;
import org.be.manager.bod.dto.request.user.CreateStaffUserRequest;
import org.be.manager.bod.dto.request.user.UserDepartmentTransferRequest;
import org.be.manager.bod.dto.request.user.UpdateUserRequest;
import org.be.manager.bod.dto.response.department.DepartmentSummaryDto;
import org.be.manager.bod.dto.response.role.RoleResponse;
import org.be.manager.bod.dto.response.user.UserCreateContextResponse;
import org.be.manager.bod.dto.response.user.UserDetailDto;
import org.be.manager.bod.dto.response.user.UserDetailResponse;
import org.be.manager.bod.dto.response.user.UpdateUserResponse;
import org.be.manager.bod.dto.response.user.UserTableDto;
import org.be.manager.bod.dto.response.user.UserTableResponse;
import org.be.manager.bod.dto.response.user.UserUpdateContextResponse;
import org.be.manager.bod.service.interfaces.department.IDepartmentDomainService;
import org.be.manager.bod.service.interfaces.role.IRoleDomainService;
import org.be.manager.bod.service.interfaces.user.IManagerUserDomainService;
import org.be.manager.bod.service.interfaces.user.IManagerUserPermService;
import org.be.manager.bod.service.interfaces.user.IManagerUserService;
import org.be.manager.enums.CodeRole;
import org.be.manager.enums.DepartmentStatus;
import org.be.manager.enums.UserStatus;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ManagerUserService implements IManagerUserService {

    private static final String STATUS_UPDATE_PERMISSION_DENIED = "STATUS_UPDATE_PERMISSION_DENIED";
    private static final String STATUS_UPDATE_SELF_FORBIDDEN = "STATUS_UPDATE_SELF_FORBIDDEN";
    private static final String STATUS_UPDATE_MISSING_TARGET = "STATUS_UPDATE_MISSING_TARGET";

    private final IManagerUserDomainService managerUserDomainService;
    private final IManagerUserPermService managerUserPermService;
    private final IDepartmentDomainService departmentDomainService;
    private final IRoleDomainService roleDomainService;

    private List<UserTableDto> applyListFilters(List<UserTableDto> users) {
        if (managerUserPermService.isOnlyOwnEmployeeView()) {
            UUID ownDeptId = managerUserPermService.getOwnDepartmentIdForFilter();
            users = users.stream()
                    .filter(u -> ownDeptId != null && ownDeptId.equals(u.getDepartmentId()))
                    .toList();
        }

        if (!managerUserPermService.canViewAllAdmin()) {
            users = users.stream()
                    .filter(u -> u.getRoleCode() != CodeRole.ROLE_ADMIN)
                    .toList();
        }
        return users;
    }

    @Override
    public UserTableResponse getAllUser() {
        managerUserPermService.checkList();
        List<UserTableDto> users = applyListFilters(managerUserDomainService.getAllUser());
        return new UserTableResponse(users, managerUserPermService.buildListPerms());
    }

    @Override
    public UserDetailResponse getUserById(UUID id) {
        managerUserPermService.checkGetById(id);
        return new UserDetailResponse(
                managerUserDomainService.getUserById(id),
                managerUserPermService.buildDetailPerms(id)
        );
    }

    @Override
    public CreateUpdateResponse createAccount(CreateUserRequest request, MultipartFile file) {
        managerUserPermService.checkCreateManagerAccount();
        return managerUserDomainService.createAccount(request, file);
    }

    @Override
    public CreateUpdateResponse createStaffAccountByManager(CreateStaffUserRequest request, MultipartFile file) {
        managerUserPermService.checkCreateStaffAccountByManager();
        return managerUserDomainService.createStaffAccountByManager(request, file);
    }

    @Override
    public UpdateUserResponse updateUserDetail(UUID id, UpdateUserRequest request, MultipartFile file) {
        managerUserPermService.checkUpdateUserDetail(id);

        CreateUpdateResponse baseResponse = managerUserDomainService.updateUserDetail(id, request, file);
        UpdateUserResponse response = new UpdateUserResponse(baseResponse.getId());
        handleStatusUpdate(id, request, response);
        return response;
    }

    private void handleStatusUpdate(UUID id, UpdateUserRequest request, UpdateUserResponse response) {
        boolean isUpdatingStatus = request != null && request.isUpdatingStatus();
        if (!isUpdatingStatus) {
            return;
        }

        boolean isPermittedToUpdateStatus = managerUserPermService.isPermittedToUpdateStatus();
        boolean isOwnAccount = managerUserPermService.isOwnAccount(id);

        UserStatus targetStatus = request.getUserStatus();

        if (targetStatus == null) {
            response.setStatusUpdateApplied(false);
            response.setStatusWarningCode(STATUS_UPDATE_MISSING_TARGET);
            response.setStatusWarningMessage("User status update requested but no target status was provided");
            return;
        }

        if (!isPermittedToUpdateStatus) {
            response.setStatusUpdateApplied(false);
            response.setStatusWarningCode(STATUS_UPDATE_PERMISSION_DENIED);
            response.setStatusWarningMessage("Current user is not permitted to update account status");
            return;
        }

        if (isOwnAccount) {
            response.setStatusUpdateApplied(false);
            response.setStatusWarningCode(STATUS_UPDATE_SELF_FORBIDDEN);
            response.setStatusWarningMessage("Current user cannot update their own account status");
            return;
        }

        managerUserDomainService.updateUserStatus(id, targetStatus);
        response.setStatusUpdateApplied(true);
        response.setStatusWarningCode(null);
        response.setStatusWarningMessage(null);
    }

    @Override
    public CreateUpdateResponse transferUserDepartment(UUID id, UserDepartmentTransferRequest request) {
        managerUserPermService.checkTransferUserDepartment(id);
        return managerUserDomainService.transferUserDepartment(id, request);
    }

    @Override
    public UserCreateContextResponse getUserCreateContext() {
        managerUserPermService.checkCreateManagerAccount();

        boolean scopeOwnDeptOnly = managerUserPermService.isCreateScopeOwnDeptOnly();
        boolean allowBodDept = managerUserPermService.isCreateAllowBodDept();
        boolean allowAdminRole = managerUserPermService.isCreateAllowAdminRole();

        if (!scopeOwnDeptOnly && !allowBodDept && !allowAdminRole) {
            return new UserCreateContextResponse(List.of(), List.of(), false);
        }

        return new UserCreateContextResponse(
                buildContextDeptList(scopeOwnDeptOnly, allowBodDept),
                buildContextRoleList(scopeOwnDeptOnly, allowAdminRole),
                scopeOwnDeptOnly
        );
    }

    @Override
    public UserUpdateContextResponse getUserUpdateContext(UUID id) {
        managerUserPermService.checkUpdateUserDetail(id);

        boolean scopeOwnDeptOnly = managerUserPermService.isCreateScopeOwnDeptOnly();
        boolean allowBodDept = managerUserPermService.isCreateAllowBodDept();
        boolean allowAdminRole = managerUserPermService.isCreateAllowAdminRole();
        boolean isPermittedToUpdateStatus = managerUserPermService.isPermittedToUpdateStatus();
        boolean isOwnAccount = managerUserPermService.isOwnAccount(id);
        boolean canUpdateStatus = isPermittedToUpdateStatus && !isOwnAccount;

        UserDetailDto user = managerUserDomainService.getUserById(id);

        if (!scopeOwnDeptOnly && !allowBodDept && !allowAdminRole) {
            return new UserUpdateContextResponse(
                    user,
                    List.of(),
                    List.of(),
                    false,
                    canUpdateStatus,
                    isOwnAccount,
                    isPermittedToUpdateStatus
            );
        }

        return new UserUpdateContextResponse(
                user,
                buildContextDeptList(scopeOwnDeptOnly, allowBodDept),
                buildContextRoleList(scopeOwnDeptOnly, allowAdminRole),
                scopeOwnDeptOnly,
                canUpdateStatus,
                isOwnAccount,
                isPermittedToUpdateStatus
        );
    }

    private List<DepartmentSummaryDto> buildContextDeptList(boolean scopeOwnDeptOnly, boolean allowBodDept) {
        if (scopeOwnDeptOnly) {
            UUID ownDeptId = managerUserPermService.getOwnDepartmentIdForFilter();
            return departmentDomainService.getAllDepartment().stream()
                    .filter(d -> d.getDepartmentStatus() == DepartmentStatus.ACTIVE)
                    .filter(d -> ownDeptId != null && ownDeptId.equals(d.getId()))
                    .map(d -> new DepartmentSummaryDto(d.getId(), d.getDepartmentName(), d.getDepartmentCode()))
                    .toList();
        }
        return departmentDomainService.getAllDepartment().stream()
                .filter(d -> d.getDepartmentStatus() == DepartmentStatus.ACTIVE)
                .filter(d -> allowBodDept || !"BOD".equals(d.getDepartmentCode()))
                .map(d -> new DepartmentSummaryDto(d.getId(), d.getDepartmentName(), d.getDepartmentCode()))
                .toList();
    }

    private List<RoleResponse> buildContextRoleList(boolean scopeOwnDeptOnly, boolean allowAdminRole) {
        if (scopeOwnDeptOnly) {
            return roleDomainService.getAllRoles().stream()
                    .filter(r -> r.getCodeRole() == CodeRole.ROLE_STAFF)
                    .toList();
        }

        boolean isAdmin = managerUserPermService.canViewAllAdmin();
        boolean hasOnlyOwnEmployeeView = managerUserPermService.isOnlyOwnEmployeeView();

        return roleDomainService.getAllRoles().stream()
                .filter(r -> allowAdminRole || r.getCodeRole() != CodeRole.ROLE_ADMIN)
            .filter(r -> isAdmin || hasOnlyOwnEmployeeView || r.getCodeRole() != CodeRole.ROLE_STAFF)
                .toList();
    }
}