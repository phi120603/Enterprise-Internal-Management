package org.be.manager.hod.dto.request;

import lombok.*;


@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
@Builder
public class CreateMassNotificationRequest {
    private String title;
    private String detail;
}
