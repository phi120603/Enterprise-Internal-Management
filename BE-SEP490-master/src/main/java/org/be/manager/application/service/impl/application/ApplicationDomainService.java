package org.be.manager.application.service.impl.application;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.be.manager.application.dto.request.application.ApplicationRequest;
import org.be.manager.shared.dto.response.UserResponse;
import org.be.manager.application.dto.response.application.ApplicationDto;
import org.be.manager.application.dto.response.application.ApprovalResponse;
import org.be.manager.application.repository.*;
import org.be.manager.application.service.interfaces.application.IApplicationDomainService;
import org.be.manager.application.service.interfaces.applicationlog.IApplicationLogService;
import org.be.manager.application.exception.ApplicationErrorCode;
import org.be.manager.exception.AppException;
import org.be.manager.entity.*;
import org.be.manager.enums.*;
import org.be.manager.util.AuthenticationUtil;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.*;

@Service
@RequiredArgsConstructor
public class ApplicationDomainService implements IApplicationDomainService {

    private final ApplicationRepository applicationRepository;
    private final ApprovalRepository approvalRepository;
    private final IApplicationLogService applicationLogService;

    @Override
    @Transactional
    public List<ApplicationDto> applicationList() {
        List<Application> applications = applicationRepository.findAllWithDetail();
        List<ApplicationDto> result = new ArrayList<>();
        for (Application a : applications) {
            result.add(buildApplicationDto(a));
        }
        return result;
    }

    @Override
    public ApplicationDto buildApplicationDto(Application application) {
        if (application == null) {
            return null;
        }

        ApplicationDto res = new ApplicationDto();
        res.setId(application.getId());
        res.setTitle(application.getTitle());
        res.setCreateAt(application.getCreateAt());
        res.setApplicationType(application.getApplicationType());
        res.setApplicationStatus(application.getApplicationStatus());
        res.setCanUserApprove(false);

        if (application.getUser() != null) {
            UserResponse userRes = new UserResponse();
            userRes.setUserId(application.getUser().getId());
            userRes.setFullName(application.getUser().getFullName());
            res.setCreateBy(userRes);
        }

        List<ApprovalResponse> approvalList = new ArrayList<>();
        if (application.getApprovals() != null) {
            for (Approval ap : application.getApprovals()) {
                ApprovalResponse apRes = new ApprovalResponse();
                apRes.setStepNo(ap.getStepNo());
                apRes.setApprovedAt(ap.getApprovedAt());
                apRes.setApprovalStatus(ap.getApprovalStatus());
                apRes.setComment(ap.getComment());
                if (ap.getUser() != null) {
                    UserResponse apUser = new UserResponse();
                    apUser.setUserId(ap.getUser().getId());
                    apUser.setFullName(ap.getUser().getFullName());
                    apRes.setApprovedBy(apUser);
                }
                approvalList.add(apRes);
            }
        }

        res.setApproval(approvalList);
        return res;
    }

    @Override
    @Transactional
    public Application createApplication(ApplicationRequest request) {
        return createApplication(request, false);
    }

    @Override
    @Transactional
    public Application createApplication(ApplicationRequest request, boolean allowDuplicateTitleAndType) {
        boolean exists = applicationRepository.existsByTitleAndApplicationType(
                request.getTitle(), request.getApplicationType());
        if (exists && !allowDuplicateTitleAndType) {
            throw new AppException(ApplicationErrorCode.APPLICATION_DUPLICATE_TITLE_TYPE, "Application đã tồn tại với cùng title và type");
        }
        Users user = AuthenticationUtil.getCurrentUser();
        if (user == null) {
            throw new AppException(ApplicationErrorCode.APPLICATION_USER_NOT_LOGGED_IN, "User chưa đăng nhập");
        }
        Application application = new Application();
        application.setTitle(request.getTitle());
        application.setApplicationType(request.getApplicationType());
        application.setApplicationStatus(ApplicationStatus.PENDING);
        application.setCreateAt(LocalDateTime.now());
        application.setUser(user);
        createApprovalSteps(application);
        return applicationRepository.save(application);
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
        applicationLogService.createLog(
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
    @Transactional
    public int approveApplication(UUID applicationId, String comment) {
        Users user = AuthenticationUtil.getCurrentUser();
        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new AppException(ApplicationErrorCode.APPLICATION_NOT_FOUND, "Application không tồn tại"));
        List<Approval> approvals = approvalRepository
                .findAllByApplication_IdOrderByStepNoAsc(applicationId);
        Approval currentApproval = findCurrentApproval(approvals)
                .orElseThrow(() -> new AppException(ApplicationErrorCode.APPLICATION_NO_PENDING_STEP, "Không còn step cần duyệt"));
        String oldStatus = application.getApplicationStatus().name();
        currentApproval.setApprovalStatus(ApprovedStatus.APPROVED);
        currentApproval.setApprovedAt(new Date());
        currentApproval.setComment(comment);
        currentApproval.setUser(user);

        Approval nextApproval = approvals.stream()
                .filter(a -> !a.getId().equals(currentApproval.getId()))
                .filter(this::isUnfinishedApproval)
                .findFirst()
                .orElse(null);

        if (nextApproval != null) {
            if (nextApproval.getApprovalStatus() == ApprovedStatus.PENDING) {
                nextApproval.setApprovalStatus(ApprovedStatus.IN_PROGRESS);
            }
            application.setApplicationStatus(ApplicationStatus.IN_PROGRESS);
        } else {
            application.setApplicationStatus(ApplicationStatus.APPROVED);
        }

        approvalRepository.saveAll(approvals);
        applicationRepository.save(application);
        createLog(application, "APPROVE_STEP_" + currentApproval.getStepNo(), oldStatus,
                application.getApplicationStatus().name(), comment, currentApproval.getStepNo(), false, true);
        return currentApproval.getStepNo();
    }

    @Override
    @Transactional
    public int rejectApplication(UUID applicationId, String comment) {
        Users user = AuthenticationUtil.getCurrentUser();
        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new AppException(ApplicationErrorCode.APPLICATION_NOT_FOUND, "Application không tồn tại"));
        List<Approval> approvals = approvalRepository
                .findAllByApplication_IdOrderByStepNoAsc(applicationId);
        Approval currentApproval = findCurrentApproval(approvals)
                .orElseThrow(() -> new AppException(ApplicationErrorCode.APPLICATION_NO_PENDING_STEP, "Không còn step cần duyệt"));
        String oldStatus = application.getApplicationStatus().name();
        currentApproval.setApprovalStatus(ApprovedStatus.REJECTED);
        currentApproval.setApprovedAt(new Date());
        currentApproval.setComment(comment);
        currentApproval.setUser(user);

        approvals.stream()
                .filter(a -> !a.getId().equals(currentApproval.getId()))
                .filter(a -> a.getStepNo() > currentApproval.getStepNo())
                .filter(this::isUnfinishedApproval)
                .forEach(remaining -> {
                    remaining.setApprovalStatus(ApprovedStatus.SKIPPED);
                    remaining.setApprovedAt(new Date());
                    remaining.setComment("Skipped due to previous rejection");
                });

        application.setApplicationStatus(ApplicationStatus.REJECTED);
        approvalRepository.saveAll(approvals);
        applicationRepository.save(application);
        createLog(application, "REJECT_STEP_" + currentApproval.getStepNo(), oldStatus,
                ApplicationStatus.REJECTED.name(), comment, currentApproval.getStepNo(), false, true);
        return currentApproval.getStepNo();
    }

    @Override
    @Transactional
    public void resubmitApplication(UUID applicationId) {
        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new AppException(ApplicationErrorCode.APPLICATION_NOT_FOUND, "Application không tồn tại"));
        if (application.getApplicationStatus() != ApplicationStatus.REJECTED) {
            throw new AppException(ApplicationErrorCode.APPLICATION_RESUBMIT_NOT_REJECTED, "Chỉ có thể gửi lại đơn đã bị từ chối");
        }
        List<Approval> approvals = approvalRepository
                .findAllByApplication_IdOrderByStepNoAsc(applicationId);
        String oldStatus = application.getApplicationStatus().name();
        for (Approval approval : approvals) {
            approval.setApprovalStatus(ApprovedStatus.PENDING);
            approval.setApprovedAt(null);
            approval.setComment(null);
            approval.setUser(null);
        }
        application.setApplicationStatus(ApplicationStatus.PENDING);
        approvalRepository.saveAll(approvals);
        applicationRepository.save(application);
        createLog(application, "RESUBMIT", oldStatus, ApplicationStatus.PENDING.name(),
                "Người dùng cập nhật và gửi lại đơn", 1, false, true);
    }

    private void createApprovalSteps(Application application) {
        Approval step1 = new Approval();
        step1.setApplication(application);
        step1.setStepNo(1);
        step1.setApprovalStatus(ApprovedStatus.PENDING);
        List<Approval> steps = new ArrayList<>();
        steps.add(step1);
        if (application.getApplicationType() == ApplicationType.PROPOSAL) {
            Approval step2 = new Approval();
            step2.setApplication(application);
            step2.setStepNo(2);
            step2.setApprovalStatus(ApprovedStatus.PENDING);
            steps.add(step2);
        }
        approvalRepository.saveAll(steps);
    }

    private boolean isUnfinishedApproval(Approval approval) {
        return approval.getApprovalStatus() == ApprovedStatus.PENDING
                || approval.getApprovalStatus() == ApprovedStatus.IN_PROGRESS;
    }

    private Optional<Approval> findCurrentApproval(List<Approval> approvals) {
        return approvals.stream().filter(this::isUnfinishedApproval).findFirst();
    }
}
