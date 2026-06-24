package org.be.manager.rad.service.interfaces.drawing;

import org.be.manager.rad.dto.response.drawing.DrawingDetailPerms;
import org.be.manager.rad.dto.response.drawing.DrawingTablePerms;

import java.util.UUID;

public interface IDrawingPermService {
    void checkDrawingListView();

    DrawingTablePerms buildDrawingTablePerms();

    void checkDrawingDetailView(UUID id);

    DrawingDetailPerms buildDrawingDetailPerms(UUID id);

    void checkDrawingCreate();

    void checkDrawingUpdate(UUID id);
}
