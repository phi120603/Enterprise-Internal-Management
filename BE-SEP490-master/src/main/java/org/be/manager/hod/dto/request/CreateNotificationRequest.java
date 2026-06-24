package org.be.manager.hod.dto.request;

import lombok.*;

import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
@Builder
public class CreateNotificationRequest {
    private String title;
    private String detail;

    private UUID applicationLogId;
    private UUID notifyForId;
}
