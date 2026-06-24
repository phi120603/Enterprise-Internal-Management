package org.be.manager.bod.service.interfaces.department;

import org.be.manager.bod.dto.request.department.CreateDepartmentRequest;
import org.be.manager.bod.dto.request.department.UpdateDepartmentRequest;
import org.be.manager.bod.dto.response.department.DepartmentDetailResponse;
import org.be.manager.bod.dto.response.department.DepartmentTableResponse;
import org.be.manager.bod.dto.response.department.DepartmentUpdateContextResponse;
import org.be.manager.bod.dto.response.department.UpdateDepartmentResponse;
import org.be.manager.shared.dto.response.CreateUpdateResponse;

import java.util.UUID;

public interface IDepartmentService {
    DepartmentTableResponse getAllDepartment();

    DepartmentDetailResponse getDepartmentById(UUID departmentId);

    Void getDepartmentCreateContext();

    CreateUpdateResponse createDepartment(CreateDepartmentRequest request);

    DepartmentUpdateContextResponse getDepartmentUpdateContext(UUID id);

    UpdateDepartmentResponse updateDepartmentById(UUID departmentId, UpdateDepartmentRequest request);
}