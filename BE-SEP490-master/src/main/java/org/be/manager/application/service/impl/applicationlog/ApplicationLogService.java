package org.be.manager.application.service.impl.applicationlog;

import lombok.RequiredArgsConstructor;
import org.be.manager.application.repository.ApplicationLogRepository;
import org.be.manager.application.service.interfaces.applicationlog.IApplicationLogService;
import org.be.manager.application.exception.ApplicationErrorCode;
import org.be.manager.exception.AppException;
import org.be.manager.entity.ApplicationLog;
import org.be.manager.entity.Users;
import org.be.manager.enums.ApplicationType;
import org.be.manager.enums.CodeRole;
import org.be.manager.entity.Application;
import org.be.manager.hod.dto.request.CreateMassNotificationWithAppLogRequest;
import org.be.manager.hod.service.impl.NotificationService;
import org.be.manager.security.repository.MyAppUserRepository;
import org.be.manager.util.AuthenticationUtil;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ApplicationLogService implements IApplicationLogService {

    private final ApplicationLogRepository applicationLogRepository;
    private final MyAppUserRepository myAppUserRepository;
    private final NotificationService notificationService;

    @Override
    public void createLog(Application application,
                          String action,
                          String oldStatus,
                          String newStatus,
                          String note,
                          int stepNo,
                          boolean isCreateNewApplication,
                          boolean isReviewApplication) {
        Users user = AuthenticationUtil.getCurrentUser();
        ApplicationLog log = new ApplicationLog();
        log.setApplication(application);
        log.setApplicationLogAction(action);
        log.setOldStatus(oldStatus);
        log.setNewStatus(newStatus);
        log.setActionAt(new Date().toString());
        log.setUser(user);
        log.setNote(note);
        applicationLogRepository.save(log);

        String applicationType = ApplicationType.toVietnamese(application.getApplicationType());
        if (isCreateNewApplication) {
            List<Users> users;
            if (application.getApplicationType() == ApplicationType.PROPOSAL) {
                users = myAppUserRepository.findByDepartmentAndRole("RD", CodeRole.ROLE_MANAGER);
            } else {
                users = myAppUserRepository.findByDepartmentCode("BOD");
            }
            if (users != null && !users.isEmpty()) {
                notificationService.createMassNotification(new CreateMassNotificationWithAppLogRequest(
                        "Có " + applicationType + " mới đang cần bạn xem xét.",
                        applicationType + " " + application.getTitle() + " đang cần bạn xem xét.",
                        log.getId(),
                        users.stream().map(Users::getId).collect(Collectors.toList()),
                        false
                ));
            }
        }

        if (isReviewApplication) {
            if (application.getApplicationType() == ApplicationType.PROPOSAL) {
                switch (stepNo) {
                    case 2:
                        break;
                    case 1: {
                        List<Users> users = myAppUserRepository.findByDepartmentCode("BOD");
                        if (users != null && !users.isEmpty()) {
                            notificationService.createMassNotification(new CreateMassNotificationWithAppLogRequest(
                                    "Có " + applicationType + " mới đang cần bạn xem xét.",
                                    applicationType + " " + application.getTitle() + " đang cần bạn xem xét.",
                                    log.getId(),
                                    users.stream().map(Users::getId).collect(Collectors.toList()),
                                    false
                            ));
                        }
                        break;
                    }
                    default:
                        throw new AppException(ApplicationErrorCode.APPLICATION_LOG_INVALID_STEP, "Giá trị step không hợp lệ cho đơn đề xuất");
                }
            }
            if (application.getUser() != null) {
                notificationService.createMassNotification(new CreateMassNotificationWithAppLogRequest(
                        "Có một " + applicationType + " của bạn đã được xem xét.",
                        applicationType + " " + application.getTitle() + " đã được xem xét.",
                        log.getId(),
                        List.of(application.getUser().getId()),
                        false
                ));
            }
        }
    }
}
