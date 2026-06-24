package org.be.manager.bod.service.interfaces.department;

import org.be.manager.bod.dto.response.department.DepartmentDetailPerms;
import org.be.manager.bod.dto.response.department.DepartmentTablePerms;

import java.util.UUID;

public interface IDepartmentPermService {
    DepartmentTablePerms buildTablePerms();

    DepartmentDetailPerms buildDetailPerms();

    void checkGetById(UUID departmentId);

    void checkCreate();

    void checkUpdate(UUID departmentId);

    boolean isPermittedToUpdateStatus();
}