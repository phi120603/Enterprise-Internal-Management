package org.be.manager.bod.service.interfaces.department;

import org.be.manager.bod.dto.request.department.CreateDepartmentRequest;
import org.be.manager.bod.dto.request.department.UpdateDepartmentRequest;
import org.be.manager.bod.dto.response.department.DepartmentDetailDto;
import org.be.manager.bod.dto.response.department.DepartmentTableDto;
import org.be.manager.enums.DepartmentStatus;
import org.be.manager.shared.dto.response.CreateUpdateResponse;

import java.util.List;
import java.util.UUID;

public interface IDepartmentDomainService {
    List<DepartmentTableDto> getAllDepartment();

    DepartmentDetailDto getDepartmentById(UUID departmentId);

    CreateUpdateResponse createDepartment(CreateDepartmentRequest request);

    CreateUpdateResponse updateDepartmentById(UUID departmentId, UpdateDepartmentRequest request);

    CreateUpdateResponse updateDepartmentStatus(UUID id, DepartmentStatus status);

    boolean isDepartmentNotEmpty(UUID id);
}