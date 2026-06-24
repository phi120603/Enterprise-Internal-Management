package org.be.manager.rad.service.impl.drawing;

import lombok.RequiredArgsConstructor;
import org.be.manager.plan.service.interfaces.plan.IPlanDomainService;
import org.be.manager.rad.dto.request.drawing.CreateDrawingRequest;
import org.be.manager.rad.dto.request.drawing.UpdateDrawingRequest;
import org.be.manager.rad.dto.response.drawing.DrawingCreateContextResponse;
import org.be.manager.rad.dto.response.drawing.DrawingUpdateContextResponse;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.rad.dto.response.drawing.DrawingTableResponse;
import org.be.manager.rad.dto.response.drawing.DrawingDetailResponse;
import org.be.manager.rad.service.interfaces.drawing.IDrawingDomainService;
import org.be.manager.rad.service.interfaces.drawing.IDrawingPermService;
import org.be.manager.rad.service.interfaces.drawing.IDrawingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class DrawingService implements IDrawingService {

    @Autowired
    private final IDrawingDomainService drawingDomainService;

    @Autowired
    private final IDrawingPermService drawingPermService;

    @Autowired
    private final IPlanDomainService planDomainService;

    @Override
    public DrawingTableResponse getAllDrawing() {
        drawingPermService.checkDrawingListView();
        return new DrawingTableResponse(
                drawingDomainService.getAllDrawing(),
                drawingPermService.buildDrawingTablePerms()
        );
    }

    @Override
    public DrawingDetailResponse getDrawingDetail(UUID id) {
        drawingPermService.checkDrawingDetailView(id);
        return new DrawingDetailResponse(
                drawingDomainService.getDrawingDetail(id),
                drawingPermService.buildDrawingDetailPerms(id)
        );
    }

    @Override
    public CreateUpdateResponse createDrawing(CreateDrawingRequest request) {
        drawingPermService.checkDrawingCreate();
        return drawingDomainService.createDrawing(request);
    }

    @Override
    public CreateUpdateResponse updateDrawing(UUID id, UpdateDrawingRequest request) {
        drawingPermService.checkDrawingUpdate(id);
        return drawingDomainService.updateDrawing(id, request);
    }

    @Override
    public DrawingCreateContextResponse getCollectionCreateContext() {
        drawingPermService.checkDrawingCreate();
        return new DrawingCreateContextResponse(planDomainService.getDesignPlansForCollectionCreate());
    }

    @Override
    public DrawingUpdateContextResponse getDrawingUpdateContext(UUID id) {
        drawingPermService.checkDrawingUpdate(id);
        return new DrawingUpdateContextResponse(drawingDomainService.getDrawingDetail(id));
    }
}
