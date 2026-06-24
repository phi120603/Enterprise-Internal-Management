package org.be.manager.rad.dto.request.drawing;

import lombok.*;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class UpdateDrawingRequest {
    private String drawingName;
    private String drawingCode;
}
