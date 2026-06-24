package org.be.manager.application.service.impl.application;

import lombok.RequiredArgsConstructor;
import org.be.manager.application.dto.request.application.ApplicationRequest;
import org.be.manager.application.dto.response.application.ApprovalResponse;
import org.be.manager.application.dto.response.application.ApplicationDto;
import org.be.manager.application.dto.response.application.ApplicationResponse;
import org.be.manager.application.service.interfaces.application.IApplicationDomainService;
import org.be.manager.application.service.interfaces.application.IApplicationPermService;
import org.be.manager.application.service.interfaces.application.IApplicationService;
import org.be.manager.entity.Application;
import org.be.manager.enums.ApprovedStatus;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ApplicationService implements IApplicationService {

    private final IApplicationDomainService applicationDomainService;
    private final IApplicationPermService applicationPermService;

    private List<ApplicationDto> applyListFilters(List<ApplicationDto> applications) {
        return applications.stream()
                .filter(a -> a != null && applicationPermService.canViewApplicationTypeDetail(a.getApplicationType()))
                .toList();
    }

    private Integer resolveCurrentStep(ApplicationDto application) {
        if (application == null || application.getApproval() == null) {
            return null;
        }
        return application.getApproval().stream()
                .filter(a -> a != null && a.getStepNo() != null)
                .filter(this::isUnfinishedApproval)
                .map(ApprovalResponse::getStepNo)
                .min(Integer::compareTo)
                .orElse(null);
    }

    private boolean isUnfinishedApproval(ApprovalResponse approval) {
        return approval.getApprovalStatus() == ApprovedStatus.PENDING
                || approval.getApprovalStatus() == ApprovedStatus.IN_PROGRESS;
    }

    private ApplicationDto enrichCanUserApprove(ApplicationDto application) {
        if (application == null) {
            return null;
        }

        Integer currentStep = resolveCurrentStep(application);
        boolean canApprove = applicationPermService
                .canApproveApplicationTypeAtStep(application.getApplicationType(), currentStep);
        application.setCanUserApprove(canApprove);
        return application;
    }

    @Override
    public ApplicationDto buildApplicationDto(Application application) {
        ApplicationDto dto = applicationDomainService.buildApplicationDto(application);
        return enrichCanUserApprove(dto);
    }

    @Override
    public ApplicationResponse applicationList() {
        applicationPermService.checkApplicationList();
        List<ApplicationDto> applications = applicationDomainService.applicationList().stream()
                .map(this::enrichCanUserApprove)
                .toList();
        List<ApplicationDto> filteredApplications = applyListFilters(applications);
        return new ApplicationResponse(filteredApplications, applicationPermService.buildApplicationPerms());
    }

    @Override
    public Application createApplication(ApplicationRequest request) {
        return applicationDomainService.createApplication(request);
    }

    @Override
    public Application createApplication(ApplicationRequest request, boolean bypassDuplicateCheck) {
        return applicationDomainService.createApplication(request, bypassDuplicateCheck);
    }

    @Override
    public void createLog(Application application,
                          String action,
                          String oldStatus,
                          String newStatus,
                          String note,
                          int stepNo,
                          boolean isCreateNewApplication,
                          boolean isReviewApplication) {
        applicationDomainService.createLog(
                application,
                action,
                oldStatus,
                newStatus,
                note,
                stepNo,
                isCreateNewApplication,
                isReviewApplication);
    }

    @Override
    public int approveApplication(UUID appId, String comment) {
        return applicationDomainService.approveApplication(appId, comment);
    }

    @Override
    public int rejectApplication(UUID appId, String comment) {
        return applicationDomainService.rejectApplication(appId, comment);
    }

    @Override
    public void resubmitApplication(UUID appId) {
        applicationDomainService.resubmitApplication(appId);
    }
}
