package org.be.manager.rad.dto.response.drawing;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class DrawingTablePerms {
    private boolean canViewDrawingDetail;
    private boolean canCreateDrawing;
}
