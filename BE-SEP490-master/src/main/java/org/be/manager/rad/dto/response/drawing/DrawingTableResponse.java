package org.be.manager.rad.dto.response.drawing;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@AllArgsConstructor
@NoArgsConstructor
@Data
public class DrawingTableResponse {
    private List<DrawingTableDto> drawingList;
    private DrawingTablePerms perms;
}
