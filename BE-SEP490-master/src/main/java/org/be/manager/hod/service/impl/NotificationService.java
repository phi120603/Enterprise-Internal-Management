package org.be.manager.hod.service.impl;


import jakarta.transaction.Transactional;
import org.be.manager.application.repository.ApplicationLogRepository;
import org.be.manager.entity.ApplicationLog;
import org.be.manager.entity.Notification;
import org.be.manager.hod.dto.request.CreateMassNotificationWithAppLogRequest;
import org.be.manager.hod.dto.request.CreateNotificationRequest;
import org.be.manager.hod.dto.response.NotificationResponse;

import org.be.manager.hod.repository.NotificationRepository;
import org.be.manager.hod.service.interfaces.INotificationService;
import org.be.manager.entity.Users;
import org.be.manager.enums.UserStatus;
import org.be.manager.exception.AppException;
import org.be.manager.hod.exception.HodErrorCode;
import org.be.manager.security.repository.MyAppUserRepository;
import org.be.manager.util.AuthenticationUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;


import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
public class NotificationService implements INotificationService {

    @Autowired
    private ApplicationLogRepository applicationLogRepository;

    @Autowired
    private NotificationRepository notificationRepository;

    @Autowired
    private MyAppUserRepository userRepository;

    @Override
    public List<NotificationResponse> getAllNotifications() {
        Users currentUser = AuthenticationUtil.getCurrentUser();
        if (currentUser == null) {
            throw new AppException(HodErrorCode.USER_NOT_LOGGED_IN, "Người dùng chưa đăng nhập");
        }

        return notificationRepository
                .findByNotifyForId(currentUser.getId())
                .stream()
                .map(notification -> NotificationResponse.builder()
                        .id(notification.getId())
                        .title(notification.getNotificationTitle())
                        .detail(notification.getNotificationDetail())
                        .createdAt(notification.getCreatedAt())
                        .isRead(notification.isRead())
                        .build())
                .toList();
    }

    @Override
    public List<NotificationResponse> getAllUnreadNotifications() {
        Users currentUser = AuthenticationUtil.getCurrentUser();
        if (currentUser == null) {
            throw new AppException(HodErrorCode.USER_NOT_LOGGED_IN, "Người dùng chưa đăng nhập");
        }

        return notificationRepository
                .findByNotifyForId(currentUser.getId())
                .stream()
                .filter(notification -> !notification.isRead())
                .map(notification -> NotificationResponse.builder()
                        .id(notification.getId())
                        .title(notification.getNotificationTitle())
                        .detail(notification.getNotificationDetail())
                        .createdAt(notification.getCreatedAt())
                        .isRead(notification.isRead())
                        .build())
                .toList();
    }

    @Transactional
    public void createMassNotification(CreateMassNotificationWithAppLogRequest request) {
        List<UUID> userIds;
        if (request.isNotifyAll()) {
            userIds = userRepository.findAll()
                    .stream()
                    .filter(user -> user.getUserStatus() == UserStatus.ACTIVE)
                    .map(Users::getId)
                    .toList();
        } else {
            if (request.getNotifyForIds() == null || request.getNotifyForIds().isEmpty()) {
                throw new AppException(HodErrorCode.NOTIFICATION_RECIPIENT_REQUIRED, "Danh sách người nhận không được để trống");
            }

            userIds = request.getNotifyForIds();
        }

        for (UUID userId : userIds) {
            CreateNotificationRequest createRequest = CreateNotificationRequest.builder()
                    .title(request.getTitle())
                    .detail(request.getDetail())
                    .applicationLogId(request.getApplicationLogId())
                    .notifyForId(userId)
                    .build();

            createNotification(createRequest);
        }
    }

    @Transactional
    public void createNotification(CreateNotificationRequest createNotificationRequest) {
        ApplicationLog applicationLog = null;
        if (createNotificationRequest.getApplicationLogId() != null) {
            applicationLog = applicationLogRepository
                    .findById(createNotificationRequest.getApplicationLogId())
                    .orElse(null);
        }

        Users user = userRepository.findById(createNotificationRequest.getNotifyForId())
                .orElseThrow(() -> new AppException(HodErrorCode.USER_NOT_FOUND, "Người dùng không tồn tại"));
        if (user.getUserStatus() != UserStatus.ACTIVE) {
            throw new AppException(HodErrorCode.USER_INACTIVE, "Không thể gửi thông báo cho tài khoản đã bị vô hiệu hóa");
        }

        Notification notification = new Notification();
        notification.setNotificationTitle(createNotificationRequest.getTitle());
        notification.setNotificationDetail(createNotificationRequest.getDetail());
        notification.setCreatedAt(LocalDateTime.now());
        notification.setRead(false);

        notification.setApplicationLog(applicationLog);
        notification.setNotifyFor(user);

        notificationRepository.save(notification);
    }

    @Transactional
    public void readNotification(UUID notificationID) {
        Notification notification = notificationRepository.findById(notificationID)
                .orElseThrow(() -> new AppException(HodErrorCode.NOTIFICATION_NOT_FOUND, "Thông báo không tồn tại"));

        notification.setRead(true);
        notificationRepository.save(notification);
    }

    @Transactional
    public void readAllNotification() {
        Users user = AuthenticationUtil.getCurrentUser();
        if (user == null) {
            throw new AppException(HodErrorCode.USER_NOT_LOGGED_IN, "Người dùng chưa đăng nhập");
        }

        List<Notification> notificationList = notificationRepository.findByNotifyForId(user.getId());
        notificationList.forEach(notification -> notification.setRead(true));
    }
}
