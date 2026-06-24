package org.be.manager.hod.service.interfaces;

import org.be.manager.hod.dto.request.CreateMassNotificationWithAppLogRequest;
import org.be.manager.hod.dto.response.NotificationResponse;

import java.util.List;
import java.util.UUID;

public interface INotificationService {
    List<NotificationResponse> getAllNotifications();

    List<NotificationResponse> getAllUnreadNotifications();

    void createMassNotification(CreateMassNotificationWithAppLogRequest request);

    void readNotification(UUID notificationID);

    void readAllNotification();
}
