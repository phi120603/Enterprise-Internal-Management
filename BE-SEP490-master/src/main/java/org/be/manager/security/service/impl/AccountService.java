package org.be.manager.security.service.impl;

import org.be.manager.entity.Department;
import org.be.manager.entity.DepartmentUserRole;
import org.be.manager.entity.Role;
import org.be.manager.entity.Users;
import org.be.manager.enums.CodeRole;
import org.be.manager.enums.DepartmentStatus;
import org.be.manager.enums.UserStatus;
import org.be.manager.exception.AppException;
import org.be.manager.security.dto.request.CreateUserRequest;
import org.be.manager.security.repository.DepartmentRepository;
import org.be.manager.security.repository.DepartmentUserRoleRepository;
import org.be.manager.security.repository.MyAppUserRepository;
import org.be.manager.security.repository.RoleRepository;
import org.be.manager.security.service.interfaces.IAccountService;
import org.be.manager.security.exception.SecurityErrorCode;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AccountService implements IAccountService {
    @Autowired
    private MyAppUserRepository repository;
    @Autowired
    private PasswordEncoder passwordEncoder;
    @Autowired
    private RoleRepository roleRepository;
    @Autowired
    private DepartmentRepository departmentRepository;
    @Autowired
    private DepartmentUserRoleRepository durRepository;

    @Override
    @Transactional
    public CreateUpdateResponse createUser(CreateUserRequest createUserRequest) {
        if (createUserRequest == null) {
            throw new IllegalArgumentException("User request is required");
        }

        if (repository.findByEmail(createUserRequest.getEmail()).isPresent()) {
            throw new AppException(SecurityErrorCode.USER_EMAIL_ALREADY_EXISTS, "Email đã tồn tại");
        }

        if (createUserRequest.getRole() == null) {
            throw new IllegalArgumentException("Role name is required");
        }

        if (createUserRequest.getUsername() == null || createUserRequest.getUsername().isBlank()) {
            throw new IllegalArgumentException("Username is required");
        }

        if (createUserRequest.getPassword() == null || createUserRequest.getPassword().isBlank()) {
            throw new IllegalArgumentException("Password is required");
        }

        String encodedPassword = passwordEncoder.encode(createUserRequest.getPassword());
        String normalizedUsername = createUserRequest.getUsername().trim();
        String normalizedFullname = createUserRequest.getFullName().trim();

        Users user = new Users();
        user.setUsername(normalizedUsername);
        user.setFullName(normalizedFullname);
        String normalizedAddress = createUserRequest.getAddress() == null
                ? ""
                : createUserRequest.getAddress().trim();
        if (normalizedAddress.isBlank() && createUserRequest.getDepartment() != null) {
            normalizedAddress = createUserRequest.getDepartment().trim();
        }
        user.setAddress(normalizedAddress);
        user.setPhoneNumber(createUserRequest.getPhoneNumber());
        user.setCitizenId(createUserRequest.getCitizenId());
        user.setEmail(createUserRequest.getEmail());
        user.setPassword(encodedPassword);
        user.setUserStatus(UserStatus.ACTIVE);
        user = repository.save(user);

        Role role = roleRepository.findByCodeRole(CodeRole.valueOf(createUserRequest.getRole()))
                .orElseThrow(() -> new RuntimeException("Role not found"));

        Department department = departmentRepository.findByDepartmentCode(createUserRequest.getDepartment())
                .orElseThrow(() -> new RuntimeException("Department not found"));

        if (department.getDepartmentStatus() != DepartmentStatus.ACTIVE) {
            throw new AppException(SecurityErrorCode.DEPARTMENT_NOT_ACTIVE, "Phòng ban không hoạt động");
        }

        DepartmentUserRole dur = new DepartmentUserRole();
        dur.setUser(user);
        dur.setRole(role);
        dur.setDepartment(department);
        durRepository.save(dur);

        return new CreateUpdateResponse(user.getId());
    }
}