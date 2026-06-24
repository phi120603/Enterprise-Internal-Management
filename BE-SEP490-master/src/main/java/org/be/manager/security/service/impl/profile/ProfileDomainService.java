package org.be.manager.security.service.impl.profile;

import lombok.RequiredArgsConstructor;
import org.be.manager.entity.Department;
import org.be.manager.entity.Role;
import org.be.manager.entity.Users;
import org.be.manager.enums.CodeRole;
import org.be.manager.enums.ObjectType;
import org.be.manager.imagesCloudinary.service.impl.ImageService;
import org.be.manager.exception.AppException;
import org.be.manager.security.dto.request.profile.UpdateProfileRequest;
import org.be.manager.security.dto.response.profile.ProfileDto;
import org.be.manager.security.repository.DepartmentRepository;
import org.be.manager.security.repository.MyAppUserRepository;
import org.be.manager.security.exception.SecurityErrorCode;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.security.repository.RoleRepository;
import org.be.manager.security.service.interfaces.profile.IProfileDomainService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ProfileDomainService implements IProfileDomainService {

    private final MyAppUserRepository repository;
    private final PasswordEncoder passwordEncoder;
    private final RoleRepository roleRepository;
    private final DepartmentRepository departmentRepository;
    private final ImageService imageService;

    @Override
    public String getUserProfileImageById(UUID id) {
        Users user = repository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        return imageService.getImageUrl(user.getId().toString(), ObjectType.USER);
    }

    @Override
    public ProfileDto getProfileByEmail(String email) {
        Users user = repository.findByEmailWithRoles(email)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        List<String> roles = user.getDepartmentUserRoles().stream()
                .filter(dur -> dur.getRole() != null && dur.getRole().getCodeRole() != null)
                .map(dur -> dur.getRole().getCodeRole().name())
                .distinct()
                .toList();
        CodeRole codeRole = CodeRole.valueOf(roles.getFirst());
        Role role = roleRepository.findByCodeRole(codeRole)
                .orElseThrow(() -> new IllegalArgumentException("Role not found"));

        List<String> departments = user.getDepartmentUserRoles().stream()
                .filter(dur -> dur.getDepartment() != null)
                .map(dur -> dur.getDepartment().getDepartmentCode())
                .distinct()
                .toList();
        String departmentCode = departments.getFirst();
        Department department = departmentRepository.findByDepartmentCode(departmentCode)
                .orElseThrow(() -> new IllegalArgumentException("Department not found"));

        String imageUrl = imageService.getImageUrl(user.getId().toString(), ObjectType.USER);

        ProfileDto data = new ProfileDto(
                user.getId(),
                user.getUsername(),
                user.getFullName(),
                user.getEmail(),
                user.getPhoneNumber(),
                user.getAddress(),
                user.getUserStatus(),
                user.getCitizenId(),
                imageUrl,
                department.getId(),
                department.getDepartmentName(),
                role.getId(),
                role.getRoleName()
        );

        return data;
    }

    @Override
    public CreateUpdateResponse updateMyProfile(String email, UpdateProfileRequest request, MultipartFile file) {
        Users user = repository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        if (request.getUsername() != null && !request.getUsername().isBlank()) {
            user.setUsername(request.getUsername());
        }
        if (request.getFullName() != null && !request.getFullName().isBlank()) {
            user.setFullName(request.getFullName());
        }
        if (request.getPhoneNumber() != null && !request.getPhoneNumber().isBlank()) {
            user.setPhoneNumber(request.getPhoneNumber());
        }
        if (request.getAddress() != null && !request.getAddress().isBlank()) {
            user.setAddress(request.getAddress());
        }
        if (request.getEmail() != null && !request.getEmail().isBlank()) {
            user.setEmail(request.getEmail());
        }
        if (request.getCitizenId() != null && !request.getCitizenId().isBlank()) {
            user.setCitizenId(request.getCitizenId());
        }

        if (file != null && !file.isEmpty()) {
            imageService.updateImage(file, user.getId().toString(), ObjectType.USER);
        }

        repository.save(user);
        return new CreateUpdateResponse(user.getId());
    }

    @Override
    public void changPassword(String email, String oldPassword, String newPassword) {
        Users user = repository.findByEmail(email)
                .orElseThrow(() -> new AppException(SecurityErrorCode.USER_NOT_FOUND, "Người dùng không tồn tại"));

        if (!passwordEncoder.matches(oldPassword, user.getPassword())) {
            throw new AppException(SecurityErrorCode.USER_WRONG_PASSWORD, "Mật khẩu cũ không đúng");
        }

        user.setPassword(passwordEncoder.encode(newPassword));
        repository.save(user);
    }
}