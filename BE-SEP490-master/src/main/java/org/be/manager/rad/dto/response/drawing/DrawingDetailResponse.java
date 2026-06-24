package org.be.manager.rad.dto.response.drawing;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@AllArgsConstructor
@NoArgsConstructor
@Data
public class DrawingDetailResponse {
    private DrawingDetailDto drawing;
    private DrawingDetailPerms perms;
}
