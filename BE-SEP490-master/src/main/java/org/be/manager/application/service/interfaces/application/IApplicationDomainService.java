package org.be.manager.application.service.interfaces.application;

import org.be.manager.application.dto.request.application.ApplicationRequest;
import org.be.manager.application.dto.response.application.ApplicationDto;
import org.be.manager.entity.Application;

import java.util.List;
import java.util.UUID;

public interface IApplicationDomainService {

    List<ApplicationDto> applicationList();

    ApplicationDto buildApplicationDto(Application application);

    Application createApplication(ApplicationRequest request);

    Application createApplication(ApplicationRequest request, boolean bypassDuplicateCheck);

    void createLog(Application application, String action, String oldStatus, String newStatus, String note,
                   int stepNo, boolean isCreateNewApplication, boolean isReviewApplication);

    int approveApplication(UUID appId, String comment);

    int rejectApplication(UUID appId, String comment);

    void resubmitApplication(UUID appId);
}
