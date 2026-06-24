package org.be.manager.bod.service.interfaces.user;

import org.be.manager.bod.dto.request.user.CreateUserRequest;
import org.be.manager.bod.dto.request.user.CreateStaffUserRequest;
import org.be.manager.bod.dto.request.user.UserDepartmentTransferRequest;
import org.be.manager.bod.dto.request.user.UpdateUserRequest;
import org.be.manager.bod.dto.response.user.UserCreateContextResponse;
import org.be.manager.bod.dto.response.user.UserDetailResponse;
import org.be.manager.bod.dto.response.user.UpdateUserResponse;
import org.be.manager.bod.dto.response.user.UserUpdateContextResponse;
import org.be.manager.bod.dto.response.user.UserTableResponse;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.springframework.web.multipart.MultipartFile;

import java.util.UUID;

public interface IManagerUserService {
    UserTableResponse getAllUser();

    UserDetailResponse getUserById(UUID id);

    CreateUpdateResponse createAccount(CreateUserRequest request, MultipartFile file);

    CreateUpdateResponse createStaffAccountByManager(CreateStaffUserRequest request, MultipartFile file);

    UpdateUserResponse updateUserDetail(UUID id, UpdateUserRequest request, MultipartFile file);

    CreateUpdateResponse transferUserDepartment(UUID id, UserDepartmentTransferRequest request);

    UserCreateContextResponse getUserCreateContext();

    UserUpdateContextResponse getUserUpdateContext(UUID id);
}