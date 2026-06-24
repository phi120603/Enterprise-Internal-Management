package org.be.manager.rad.service.interfaces.drawing;

import org.be.manager.rad.dto.request.drawing.CreateDrawingRequest;
import org.be.manager.rad.dto.request.drawing.UpdateDrawingRequest;
import org.be.manager.rad.dto.response.drawing.DrawingCreateContextResponse;
import org.be.manager.rad.dto.response.drawing.DrawingUpdateContextResponse;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.rad.dto.response.drawing.DrawingTableResponse;
import org.be.manager.rad.dto.response.drawing.DrawingDetailResponse;

import java.util.UUID;

public interface IDrawingService {
    DrawingTableResponse getAllDrawing();

    DrawingDetailResponse getDrawingDetail(UUID id);

    CreateUpdateResponse createDrawing(CreateDrawingRequest request);

    CreateUpdateResponse updateDrawing(UUID id, UpdateDrawingRequest request);

    DrawingCreateContextResponse getCollectionCreateContext();

    DrawingUpdateContextResponse getDrawingUpdateContext(UUID id);
}
