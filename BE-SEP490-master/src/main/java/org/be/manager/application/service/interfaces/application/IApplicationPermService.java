package org.be.manager.application.service.interfaces.application;

import org.be.manager.application.dto.response.application.ApplicationPerms;
import org.be.manager.enums.ApplicationType;

public interface IApplicationPermService {

    void checkApplicationList();

    ApplicationPerms buildApplicationPerms();

    boolean canViewApplicationTypeDetail(ApplicationType applicationType);

    boolean canApproveApplicationTypeAtStep(ApplicationType applicationType, Integer stepNo);
}
