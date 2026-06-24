package org.be.manager.rad.dto.request.drawing;

import lombok.*;

import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class CreateDrawingRequest {
    private UUID planId;
    private String drawingName;
    private String drawingCode;
}
