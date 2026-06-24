package org.be.manager.rad.service.interfaces.sketch;

import org.be.manager.entity.TechnicalSketch;
import org.be.manager.rad.dto.request.sketch.CreateTechnicalSketchRequest;
import org.be.manager.rad.dto.request.sketch.UpdateTechnicalSketchRequest;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchDetailDto;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchSummaryDto;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchTableDto;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.UUID;

public interface ITechnicalSketchDomainService {
    List<TechnicalSketchTableDto> getAllTechnical();

    List<TechnicalSketchSummaryDto> getAllSketchSummaries();

    TechnicalSketchSummaryDto buildSketchSummary(TechnicalSketch technicalSketch);

    TechnicalSketchDetailDto viewDetailTechnical(UUID id);

    CreateUpdateResponse createTechnicalBaseOnDraft(CreateTechnicalSketchRequest request, MultipartFile file);

    CreateUpdateResponse updateTechnical(UUID id, UpdateTechnicalSketchRequest request, MultipartFile file);

    TechnicalSketchTableDto toTechnicalSketchTableDto(TechnicalSketch technicalSketch);

    TechnicalSketchDetailDto toTechnicalSketchDetailDto(TechnicalSketch technicalSketch);
}
