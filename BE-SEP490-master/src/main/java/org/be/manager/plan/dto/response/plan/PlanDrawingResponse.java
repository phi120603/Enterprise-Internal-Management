package org.be.manager.plan.dto.response.plan;

import lombok.*;
import org.be.manager.shared.dto.response.UserResponse;

import java.time.LocalDate;
import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class PlanDrawingResponse {
    private UUID id;
    private String drawingName;
    private String drawingCode;
    private LocalDate updateAt;
    private UserResponse createBy;
}
