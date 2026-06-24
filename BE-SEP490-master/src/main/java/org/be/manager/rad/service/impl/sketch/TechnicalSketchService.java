package org.be.manager.rad.service.impl.sketch;

import lombok.RequiredArgsConstructor;
import org.be.manager.rad.dto.request.sketch.CreateTechnicalSketchRequest;
import org.be.manager.rad.dto.request.sketch.UpdateTechnicalSketchRequest;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchCreateContextResponse;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchTableResponse;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchDetailResponse;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchUpdateContextResponse;
import org.be.manager.rad.service.interfaces.draft.IDraftDomainService;
import org.be.manager.rad.service.interfaces.fabric.IFabricCategoryDomainService;
import org.be.manager.rad.service.interfaces.sketch.ITechnicalSketchDomainService;
import org.be.manager.rad.service.interfaces.sketch.ITechnicalSketchPermService;
import org.be.manager.rad.service.interfaces.sketch.ITechnicalSketchService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class TechnicalSketchService implements ITechnicalSketchService {

    @Autowired
    private final ITechnicalSketchDomainService technicalSketchDomainService;

    @Autowired
    private final ITechnicalSketchPermService technicalSketchPermService;

    @Autowired
    private final IDraftDomainService draftDomainService;

    @Autowired
    private final IFabricCategoryDomainService fabricCategoryDomainService;

    @Override
    public TechnicalSketchTableResponse getAllTechnical() {
        technicalSketchPermService.checkTechnicalListView();
        return new TechnicalSketchTableResponse(
                technicalSketchDomainService.getAllTechnical(),
                technicalSketchPermService.buildTechnicalSketchTablePerms()
        );
    }

    @Override
    public TechnicalSketchDetailResponse viewDetailTechnical(UUID id) {
        technicalSketchPermService.checkTechnicalDetailView(id);
        return buildDetailResponse(id);
    }

    @Override
    public TechnicalSketchDetailResponse buildDetailResponse(UUID id) {
        return new TechnicalSketchDetailResponse(
                technicalSketchDomainService.viewDetailTechnical(id),
                technicalSketchPermService.buildTechnicalSketchDetailPerms(id)
        );
    }

    @Override
    public CreateUpdateResponse createTechnicalBaseOnDraft(CreateTechnicalSketchRequest request, MultipartFile file) {
        technicalSketchPermService.checkTechnicalCreate();
        return technicalSketchDomainService.createTechnicalBaseOnDraft(request, file);
    }

    @Override
    public CreateUpdateResponse updateTechnical(UUID id, UpdateTechnicalSketchRequest request, MultipartFile file) {
        technicalSketchPermService.checkTechnicalUpdate(id);
        return technicalSketchDomainService.updateTechnical(id, request, file);
    }

    @Override
    public TechnicalSketchCreateContextResponse getSketchCreateContext() {
        technicalSketchPermService.checkTechnicalCreate();
        return new TechnicalSketchCreateContextResponse(
                draftDomainService.getDraftOptionsForSketchCreate(),
                fabricCategoryDomainService.getAllFabricCategory()
        );
    }

    @Override
    public TechnicalSketchUpdateContextResponse getSketchUpdateContext(UUID id) {
        technicalSketchPermService.checkTechnicalUpdate(id);
        return new TechnicalSketchUpdateContextResponse(
                technicalSketchDomainService.viewDetailTechnical(id),
                fabricCategoryDomainService.getAllFabricCategory()
        );
    }
}
