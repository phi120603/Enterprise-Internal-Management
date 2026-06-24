package org.be.manager.hod.dto.request;

import lombok.*;

import java.util.List;
import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
@Builder
public class CreateMassNotificationWithAppLogRequest {
    private String title;
    private String detail;

    private UUID applicationLogId;
    private List<UUID> notifyForIds;
    private boolean isNotifyAll;
}
