package org.be.manager.rad.service.interfaces.sketch;

import org.be.manager.rad.dto.request.sketch.CreateTechnicalSketchRequest;
import org.be.manager.rad.dto.request.sketch.UpdateTechnicalSketchRequest;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchCreateContextResponse;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchTableResponse;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchDetailResponse;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchUpdateContextResponse;
import org.springframework.web.multipart.MultipartFile;

import java.util.UUID;

public interface ITechnicalSketchService {
    TechnicalSketchTableResponse getAllTechnical();

    TechnicalSketchDetailResponse viewDetailTechnical(UUID id);

    CreateUpdateResponse createTechnicalBaseOnDraft(CreateTechnicalSketchRequest request, MultipartFile file);

    CreateUpdateResponse updateTechnical(UUID id, UpdateTechnicalSketchRequest request, MultipartFile file);

    TechnicalSketchCreateContextResponse getSketchCreateContext();

    TechnicalSketchUpdateContextResponse getSketchUpdateContext(UUID id);

    TechnicalSketchDetailResponse buildDetailResponse(UUID id);

}
