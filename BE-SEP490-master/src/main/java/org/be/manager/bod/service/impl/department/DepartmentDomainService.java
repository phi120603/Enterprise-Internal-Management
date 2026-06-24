package org.be.manager.bod.service.impl.department;

import lombok.RequiredArgsConstructor;
import org.be.manager.bod.dto.request.department.CreateDepartmentRequest;
import org.be.manager.bod.dto.request.department.UpdateDepartmentRequest;
import org.be.manager.bod.dto.response.department.DepartmentDetailDto;
import org.be.manager.bod.dto.response.department.DepartmentTableDto;
import org.be.manager.bod.exception.BodErrorCode;
import org.be.manager.bod.repository.ManagerDepartmentRepository;
import org.be.manager.bod.service.interfaces.department.IDepartmentDomainService;
import org.be.manager.entity.Department;
import org.be.manager.enums.DepartmentStatus;
import org.be.manager.exception.AppException;
import org.be.manager.perm.service.interfaces.IPermManagementDomainService;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class DepartmentDomainService implements IDepartmentDomainService {

    private final ManagerDepartmentRepository managerDepartmentRepository;
    private final IPermManagementDomainService permManagementDomainService;

    @Override
    public List<DepartmentTableDto> getAllDepartment() {
        return managerDepartmentRepository.getDepartmentsByHOD();
    }

    @Override
    public DepartmentDetailDto getDepartmentById(UUID id) {
        DepartmentDetailDto detail = managerDepartmentRepository.getDepartmentById(id);
        if (detail == null) {
            throw new AppException(BodErrorCode.DEPARTMENT_NOT_FOUND, "Không tìm thấy phòng ban");
        }
        detail.setWorkingUsers(managerDepartmentRepository.getWorkingUsersByDepartmentId(id));
        return detail;
    }

    @Override
    @Transactional
    public CreateUpdateResponse createDepartment(CreateDepartmentRequest request) {
        if (managerDepartmentRepository.existsByDepartmentCode(request.getDepartmentCode())) {
            throw new AppException(BodErrorCode.DEPARTMENT_CODE_DUPLICATE, "Mã phòng ban đã tồn tại");
        }

        Department department = Department.builder()
                .departmentName(request.getDepartmentName())
                .departmentCode(request.getDepartmentCode())
                .departmentDescription(request.getDepartmentDescription())
                .departmentStatus(DepartmentStatus.ACTIVE)
                .build();
        managerDepartmentRepository.save(department);

        permManagementDomainService.seedForDepartment(department);

        return new CreateUpdateResponse(department.getId());
    }

    @Override
    public CreateUpdateResponse updateDepartmentById(UUID id, UpdateDepartmentRequest request) {
        Department department = managerDepartmentRepository.findById(id)
                .orElseThrow(() -> new AppException(BodErrorCode.DEPARTMENT_NOT_FOUND, "Không tìm thấy phòng ban"));

        if (request.getDepartmentName() != null) {
            department.setDepartmentName(request.getDepartmentName());
        }
        if (request.getDepartmentDescription() != null) {
            department.setDepartmentDescription(request.getDepartmentDescription());
        }

        managerDepartmentRepository.save(department);
        return new CreateUpdateResponse(id);
    }

    @Override
    public CreateUpdateResponse updateDepartmentStatus(UUID id, DepartmentStatus status) {
        Department department = managerDepartmentRepository.findById(id)
                .orElseThrow(() -> new AppException(BodErrorCode.DEPARTMENT_NOT_FOUND, "Không tìm thấy phòng ban"));

        department.setDepartmentStatus(status);
        managerDepartmentRepository.save(department);
        return new CreateUpdateResponse(id);
    }

    @Override
    public boolean isDepartmentNotEmpty(UUID id) {
        return managerDepartmentRepository.countActiveUsersByDepartmentId(id) > 0;
    }
}