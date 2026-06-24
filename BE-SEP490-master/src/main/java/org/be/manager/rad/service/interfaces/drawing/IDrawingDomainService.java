package org.be.manager.rad.service.interfaces.drawing;

import org.be.manager.entity.Drawing;
import org.be.manager.rad.dto.request.drawing.CreateDrawingRequest;
import org.be.manager.rad.dto.request.drawing.UpdateDrawingRequest;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.rad.dto.response.drawing.DrawingDetailDto;
import org.be.manager.rad.dto.response.drawing.DrawingSummaryDto;
import org.be.manager.rad.dto.response.drawing.DrawingTableDto;

import java.util.List;
import java.util.UUID;

public interface IDrawingDomainService {
    List<DrawingTableDto> getAllDrawing();

    DrawingDetailDto getDrawingDetail(UUID id);

    CreateUpdateResponse createDrawing(CreateDrawingRequest drawingRequest);

    CreateUpdateResponse updateDrawing(UUID id, UpdateDrawingRequest drawingRequest);

    List<DrawingSummaryDto> getDrawingOptionsForDraftCreate();

    DrawingTableDto toDrawingTableDto(Drawing drawing);

    DrawingDetailDto toDrawingDetailDto(Drawing drawing);
}
