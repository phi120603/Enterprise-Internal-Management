package org.be.manager.bod.service.impl.user;

import lombok.RequiredArgsConstructor;
import org.be.manager.bod.dto.request.user.CreateUserRequest;
import org.be.manager.bod.dto.request.user.CreateStaffUserRequest;
import org.be.manager.bod.dto.request.user.UserDepartmentTransferRequest;
import org.be.manager.bod.dto.request.user.UpdateUserRequest;
import org.be.manager.bod.dto.response.user.UserDetailDto;
import org.be.manager.bod.dto.response.user.UserTableDto;
import org.be.manager.bod.exception.BodErrorCode;
import org.be.manager.bod.repository.ManagerUserRepository;
import org.be.manager.bod.service.interfaces.user.IManagerUserDomainService;
import org.be.manager.entity.Department;
import org.be.manager.entity.DepartmentUserRole;
import org.be.manager.entity.Role;
import org.be.manager.entity.Users;
import org.be.manager.enums.CodeRole;
import org.be.manager.enums.DepartmentStatus;
import org.be.manager.enums.ObjectType;
import org.be.manager.enums.UserStatus;
import org.be.manager.exception.AppException;
import org.be.manager.imagesCloudinary.service.impl.ImageService;
import org.be.manager.security.repository.DepartmentRepository;
import org.be.manager.security.repository.MyAppUserRepository;
import org.be.manager.security.repository.RoleRepository;
import org.be.manager.security.service.interfaces.IAccountService;
import org.be.manager.util.AuthenticationUtil;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ManagerUserDomainService implements IManagerUserDomainService {

    private final ManagerUserRepository managerUserRepository;
    private final IAccountService accountService;
    private final MyAppUserRepository myAppUserRepository;
    private final DepartmentRepository departmentRepository;
    private final RoleRepository roleRepository;
    private final ImageService imageService;

    @Override
    public List<UserTableDto> getAllUser() {
        List<Users> users = myAppUserRepository.findAll();
        List<UserTableDto> responses = new ArrayList<>();

        for (Users user : users) {
            List<DepartmentUserRole> relations = managerUserRepository.findByUserId(user.getId());
            DepartmentUserRole primaryRelation = relations.isEmpty() ? null : relations.get(0);

            UUID departmentId = primaryRelation != null && primaryRelation.getDepartment() != null
                    ? primaryRelation.getDepartment().getId()
                    : null;
            String departmentName = primaryRelation != null && primaryRelation.getDepartment() != null
                    ? primaryRelation.getDepartment().getDepartmentName()
                    : null;
            String departmentCode = primaryRelation != null && primaryRelation.getDepartment() != null
                    ? primaryRelation.getDepartment().getDepartmentCode()
                    : null;
            UUID roleId = primaryRelation != null && primaryRelation.getRole() != null
                    ? primaryRelation.getRole().getId()
                    : null;
            String roleName = primaryRelation != null && primaryRelation.getRole() != null
                    ? primaryRelation.getRole().getRoleName()
                    : null;
            CodeRole codeRole = primaryRelation != null && primaryRelation.getRole() != null
                    ? primaryRelation.getRole().getCodeRole()
                    : null;

            UserTableDto response = new UserTableDto(user.getId(), user.getFullName(), user.getUserStatus(), departmentId, departmentName, departmentCode, roleId, roleName, codeRole);
            responses.add(response);
        }

        return responses;
    }

    @Override
    public UserDetailDto getUserById(UUID id) {
        if(id==null){
            throw new IllegalArgumentException("id is null");
        }
        UserDetailDto userDetailResponse = managerUserRepository.getUserById(id);
        if(userDetailResponse==null){
            throw new AppException(BodErrorCode.USER_NOT_FOUND, "Không tìm thấy người dùng");

        }
        String imageUrl = imageService.getImageUrl(userDetailResponse.getId().toString(), ObjectType.USER);
        userDetailResponse.setImageUrl(imageUrl);
        return userDetailResponse;
    }

    @Override
    public CreateUpdateResponse createAccount(CreateUserRequest request, MultipartFile file) {
        if (request == null) {
            throw new IllegalArgumentException("request is null");
        }

        org.be.manager.security.dto.request.CreateUserRequest createUserRequest = new org.be.manager.security.dto.request.CreateUserRequest();
        createUserRequest.setUsername(request.getUserName());
        createUserRequest.setFullName(request.getFullName());
        createUserRequest.setPhoneNumber(request.getPhoneNumber());
        createUserRequest.setAddress(request.getAddress());
        createUserRequest.setCitizenId(request.getCitizenId());
        createUserRequest.setEmail(request.getEmail());

        createUserRequest.setPassword(request.getPassword());

        createUserRequest.setDepartment(request.getDepartmentCode());
        createUserRequest.setRole(request.getCodeRole().name());

        CreateUpdateResponse newUser = accountService.createUser(createUserRequest);
        if (file != null && !file.isEmpty()) {
            imageService.updateImage(file, newUser.getId().toString(), ObjectType.USER);
        }

        return newUser;
    }

    @Override
    public CreateUpdateResponse createStaffAccountByManager(CreateStaffUserRequest request, MultipartFile file) {
        if (request == null) {
            throw new IllegalArgumentException("request is null");
        }

        Users currentUser = AuthenticationUtil.getCurrentUser();
        if (currentUser == null) {
            throw new AppException(BodErrorCode.USER_NOT_LOGGED_IN, "Người dùng chưa đăng nhập");
        }

        List<DepartmentUserRole> actorRelations = managerUserRepository.findByUserId(currentUser.getId());
        DepartmentUserRole managerRelation = actorRelations.stream()
                .filter(rel -> rel.getRole() != null
                        && rel.getRole().getCodeRole() == CodeRole.ROLE_MANAGER
                        && rel.getDepartment() != null)
                .findFirst()
                .orElseThrow(() -> new AppException(BodErrorCode.USER_NOT_MANAGER, "Chỉ manager mới có quyền tạo tài khoản staff"));

        String managerDepartmentCode = managerRelation.getDepartment().getDepartmentCode();
        if (request.getDepartmentCode() != null && !request.getDepartmentCode().isBlank()
                && !managerDepartmentCode.equalsIgnoreCase(request.getDepartmentCode())) {
            throw new AppException(BodErrorCode.USER_WRONG_DEPARTMENT, "Manager chỉ được tạo staff cùng phòng ban");
        }

        org.be.manager.security.dto.request.CreateUserRequest createUserRequest = new org.be.manager.security.dto.request.CreateUserRequest();
        createUserRequest.setUsername(request.getUserName());
        createUserRequest.setFullName(request.getFullName());
        createUserRequest.setPhoneNumber(request.getPhoneNumber());
        createUserRequest.setAddress(request.getAddress());
        createUserRequest.setCitizenId(request.getCitizenId());
        createUserRequest.setEmail(request.getEmail());

        createUserRequest.setPassword(request.getPassword());

        createUserRequest.setDepartment(managerDepartmentCode);
        createUserRequest.setRole(CodeRole.ROLE_STAFF.name());

        CreateUpdateResponse newUser = accountService.createUser(createUserRequest);
        if (file != null && !file.isEmpty()) {
            imageService.updateImage(file, newUser.getId().toString(), ObjectType.USER);
        }

        return newUser;
    }

    @Override
    @Transactional
    public CreateUpdateResponse updateUserDetail(UUID id, UpdateUserRequest request, MultipartFile file) {
        if (id == null) {
            throw new IllegalArgumentException("id is null");
        }
        if (request == null) {
            throw new IllegalArgumentException("request is null");
        }

        Users user = myAppUserRepository.findById(id)
                .orElseThrow(() -> new AppException(BodErrorCode.USER_NOT_FOUND, "Không tìm thấy người dùng"));

        if (request.getEmail() != null && !request.getEmail().equalsIgnoreCase(user.getEmail())) {
            myAppUserRepository.findByEmail(request.getEmail()).ifPresent(existing -> {
                throw new AppException(BodErrorCode.USER_EMAIL_DUPLICATE, "Email đã tồn tại");
            });
            user.setEmail(request.getEmail());
        }
        if (request.getUserName() != null) {
            user.setUsername(request.getUserName());
        }
        if (request.getFullName() != null) {
            user.setFullName(request.getFullName());
        }
        if (request.getPhoneNumber() != null) {
            user.setPhoneNumber(request.getPhoneNumber());
        }
        if (request.getEmail() != null) {
            user.setEmail(request.getEmail());
        }
        if (request.getAddress() != null) {
            user.setAddress(request.getAddress());
        }
        if (request.getCitizenId() != null) {
            user.setCitizenId(request.getCitizenId());
        }
        myAppUserRepository.save(user);
        if (file != null && !file.isEmpty()) {
            imageService.updateImage(file, user.getId().toString(), ObjectType.USER);
        }
        transferUserDepartment(user.getId(), new UserDepartmentTransferRequest(
                request.getDepartmentCode(),
                request.getRoleCode()
        ));

        return new CreateUpdateResponse(id);
    }

    @Override
    public CreateUpdateResponse updateUserStatus(UUID id, UserStatus userStatus) {
        if (id == null) {
            throw new IllegalArgumentException("id is null");
        }
        if (userStatus == null) {
            throw new IllegalArgumentException("userStatus is null");
        }

        Users user = myAppUserRepository.findById(id)
                .orElseThrow(() -> new AppException(BodErrorCode.USER_NOT_FOUND, "Không tìm thấy người dùng"));

        user.setUserStatus(userStatus);
        myAppUserRepository.save(user);
        return new CreateUpdateResponse(id);
    }

    @Override
    public CreateUpdateResponse transferUserDepartment(UUID id, UserDepartmentTransferRequest request) {
        if (id == null) {
            throw new IllegalArgumentException("id is null");
        }
        if (request == null) {
            throw new IllegalArgumentException("request is null");
        }
        if (request.getDepartmentCode() == null || request.getDepartmentCode().isBlank()) {
            throw new IllegalArgumentException("departmentCode is required");
        }
        if (request.getRoleCode() == null || request.getRoleCode().isBlank()) {
            throw new IllegalArgumentException("roleCode is required");
        }

        myAppUserRepository.findById(id)
                .orElseThrow(() -> new AppException(BodErrorCode.USER_NOT_FOUND, "Không tìm thấy người dùng"));

        List<DepartmentUserRole> relations = managerUserRepository.findByUserId(id);
        if (relations.isEmpty()) {
            throw new AppException(BodErrorCode.USER_NO_DEPARTMENT_MAPPING, "Người dùng chưa có phân công phòng ban");
        }

        Department department = departmentRepository.findByDepartmentCode(request.getDepartmentCode())
                .orElseThrow(() -> new AppException(BodErrorCode.DEPARTMENT_NOT_FOUND, "Không tìm thấy phòng ban"));

        if (department.getDepartmentStatus() != DepartmentStatus.ACTIVE) {
            throw new AppException(BodErrorCode.DEPARTMENT_NOT_ACTIVE, "Phòng ban không hoạt động");
        }

        CodeRole codeRole;
        try {
            codeRole = CodeRole.valueOf(request.getRoleCode());
        } catch (IllegalArgumentException e) {
            throw new AppException(BodErrorCode.USER_INVALID_ROLE, "Mã vai trò không hợp lệ");
        }
        if (codeRole != CodeRole.ROLE_MANAGER && codeRole != CodeRole.ROLE_STAFF) {
            throw new AppException(BodErrorCode.USER_INVALID_ROLE, "Mã vai trò phải là ROLE_MANAGER hoặc ROLE_STAFF");
        }

        Role role = roleRepository.findByCodeRole(codeRole)
                .orElseThrow(() -> new AppException(BodErrorCode.ROLE_NOT_FOUND, "Không tìm thấy vai trò"));

        relations.forEach(rel -> {
            rel.setDepartment(department);
            rel.setRole(role);
        });
        managerUserRepository.saveAll(relations);

        return new CreateUpdateResponse(id);
    }

}