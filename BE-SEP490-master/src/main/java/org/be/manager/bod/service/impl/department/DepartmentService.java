package org.be.manager.bod.service.impl.department;

import lombok.RequiredArgsConstructor;
import org.be.manager.bod.dto.request.department.CreateDepartmentRequest;
import org.be.manager.bod.dto.request.department.UpdateDepartmentRequest;
import org.be.manager.bod.dto.response.department.DepartmentDetailResponse;
import org.be.manager.bod.dto.response.department.DepartmentTablePerms;
import org.be.manager.bod.dto.response.department.DepartmentTableResponse;
import org.be.manager.bod.dto.response.department.DepartmentUpdateContextResponse;
import org.be.manager.bod.dto.response.department.UpdateDepartmentResponse;
import org.be.manager.bod.service.interfaces.department.IDepartmentDomainService;
import org.be.manager.bod.service.interfaces.department.IDepartmentPermService;
import org.be.manager.bod.service.interfaces.department.IDepartmentService;
import org.be.manager.enums.DepartmentStatus;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class DepartmentService implements IDepartmentService {

    private final IDepartmentDomainService departmentDomainService;
    private final IDepartmentPermService departmentPermService;

    @Override
    public DepartmentTableResponse getAllDepartment() {
        DepartmentTablePerms perms = departmentPermService.buildTablePerms();
        if (perms.isCanViewOnlyOwnDepartment()) {
            return new DepartmentTableResponse(null, perms);
        }
        return new DepartmentTableResponse(
                departmentDomainService.getAllDepartment(),
                perms
        );
    }

    @Override
    public DepartmentDetailResponse getDepartmentById(UUID departmentId) {
        departmentPermService.checkGetById(departmentId);
        return new DepartmentDetailResponse(
                departmentDomainService.getDepartmentById(departmentId),
                departmentPermService.buildDetailPerms()
        );
    }

    @Override
    public Void getDepartmentCreateContext() {
        departmentPermService.checkCreate();
        return null;
    }

    @Override
    public CreateUpdateResponse createDepartment(CreateDepartmentRequest request) {
        departmentPermService.checkCreate();
        return departmentDomainService.createDepartment(request);
    }

    @Override
    public DepartmentUpdateContextResponse getDepartmentUpdateContext(UUID id) {
        departmentPermService.checkUpdate(id);
        boolean isPermittedToUpdateStatus = departmentPermService.isPermittedToUpdateStatus();
        boolean isDepartmentNotEmpty = departmentDomainService.isDepartmentNotEmpty(id);
        boolean canUpdateStatus = isPermittedToUpdateStatus && !isDepartmentNotEmpty;
        return new DepartmentUpdateContextResponse(
                departmentDomainService.getDepartmentById(id),
                canUpdateStatus,
                isPermittedToUpdateStatus,
                isDepartmentNotEmpty
        );
    }

    @Override
    public UpdateDepartmentResponse updateDepartmentById(UUID departmentId, UpdateDepartmentRequest request) {
        departmentPermService.checkUpdate(departmentId);
        departmentDomainService.updateDepartmentById(departmentId, request);
        UpdateDepartmentResponse response = new UpdateDepartmentResponse(departmentId);
        if (request.isUpdatingStatus() && request.getDepartmentStatus() != null) {
            handleStatusUpdate(departmentId, request.getDepartmentStatus(), response);
        }
        return response;
    }

    private void handleStatusUpdate(UUID departmentId, DepartmentStatus targetStatus, UpdateDepartmentResponse response) {
        if (!departmentPermService.isPermittedToUpdateStatus()) {
            response.setStatusUpdateApplied(false);
            response.setStatusWarningCode(STATUS_UPDATE_PERMISSION_DENIED);
            response.setStatusWarningMessage("You do not have permission to update department status.");
            return;
        }
        if (departmentDomainService.isDepartmentNotEmpty(departmentId)) {
            response.setStatusUpdateApplied(false);
            response.setStatusWarningCode(STATUS_UPDATE_DEPARTMENT_NOT_EMPTY);
            response.setStatusWarningMessage("Department must be empty to change its status.");
            return;
        }
        departmentDomainService.updateDepartmentStatus(departmentId, targetStatus);
        response.setStatusUpdateApplied(true);
    }

    private static final String STATUS_UPDATE_PERMISSION_DENIED = "STATUS_UPDATE_PERMISSION_DENIED";
    private static final String STATUS_UPDATE_DEPARTMENT_NOT_EMPTY = "STATUS_UPDATE_DEPARTMENT_NOT_EMPTY";
}