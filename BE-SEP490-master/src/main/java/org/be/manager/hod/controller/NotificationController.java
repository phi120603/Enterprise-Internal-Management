package org.be.manager.hod.controller;

import lombok.RequiredArgsConstructor;
import org.be.manager.constant.ApiConstant;
import org.be.manager.constant.BaseResponse;

import org.be.manager.hod.dto.request.CreateMassNotificationRequest;
import org.be.manager.hod.dto.request.CreateMassNotificationWithAppLogRequest;
import org.be.manager.hod.dto.response.NotificationResponse;
import org.be.manager.hod.service.interfaces.INotificationService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequiredArgsConstructor
@RequestMapping(ApiConstant.Notification.NOTIFICATION)
public class NotificationController {

    private final INotificationService iNotificationService;

    @GetMapping
    public ResponseEntity<BaseResponse<List<NotificationResponse>>> getAllNotifications() {

        return ResponseEntity.ok(
                BaseResponse.success(iNotificationService.getAllNotifications())
        );
    }

    @GetMapping(ApiConstant.Notification.NOTIFICATION_UNREAD)
    public ResponseEntity<BaseResponse<List<NotificationResponse>>> getAllUnreadNotifications() {

        return ResponseEntity.ok(
                BaseResponse.success(iNotificationService.getAllUnreadNotifications())
        );
    }

    @PostMapping(ApiConstant.Notification.CREATE_NOTIFICATION_FOR_ALL)
    public ResponseEntity<BaseResponse<?>> createNotificationForAll(@RequestBody CreateMassNotificationRequest request) {
        iNotificationService.createMassNotification(
                CreateMassNotificationWithAppLogRequest.builder()
                        .title(request.getTitle())
                        .detail(request.getDetail())
                        .isNotifyAll(true)
                        .build()
        );

        return ResponseEntity.ok(BaseResponse.success(null));
    }

    @PutMapping(ApiConstant.Notification.READ_NOTIFICATION)
    public ResponseEntity<BaseResponse<?>> readNotification(@PathVariable UUID notificationId) {
        iNotificationService.readNotification(notificationId);

        return ResponseEntity.ok(BaseResponse.success(null));
    }

    @PutMapping(ApiConstant.Notification.READ_ALL_NOTIFICATION)
    public ResponseEntity<BaseResponse<?>> readAllNotification() {
        iNotificationService.readAllNotification();

        return ResponseEntity.ok(BaseResponse.success(null));
    }
}