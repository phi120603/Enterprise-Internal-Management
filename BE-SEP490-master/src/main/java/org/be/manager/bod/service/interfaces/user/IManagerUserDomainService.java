package org.be.manager.bod.service.interfaces.user;

import org.be.manager.bod.dto.request.user.CreateUserRequest;
import org.be.manager.bod.dto.request.user.CreateStaffUserRequest;
import org.be.manager.bod.dto.request.user.UserDepartmentTransferRequest;
import org.be.manager.bod.dto.request.user.UpdateUserRequest;
import org.be.manager.bod.dto.response.user.UserDetailDto;
import org.be.manager.bod.dto.response.user.UserTableDto;
import org.be.manager.enums.UserStatus;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.UUID;

public interface IManagerUserDomainService {
    List<UserTableDto> getAllUser();

    UserDetailDto getUserById(UUID id);

    CreateUpdateResponse createAccount(CreateUserRequest request, MultipartFile file);

    CreateUpdateResponse createStaffAccountByManager(CreateStaffUserRequest request, MultipartFile file);

    CreateUpdateResponse updateUserDetail(UUID id, UpdateUserRequest request, MultipartFile file);

    CreateUpdateResponse updateUserStatus(UUID id, UserStatus userStatus);

    CreateUpdateResponse transferUserDepartment(UUID id, UserDepartmentTransferRequest request);
}