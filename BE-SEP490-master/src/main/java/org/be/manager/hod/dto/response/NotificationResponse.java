package org.be.manager.hod.dto.response;

import lombok.*;

import java.time.LocalDateTime;
import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
@Builder
public class NotificationResponse {
    private UUID id;
    private String title;
    private String detail;
    private LocalDateTime createdAt;
    private boolean isRead;
}
