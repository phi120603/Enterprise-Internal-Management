package org.be.manager.rad.service.interfaces.draft;

import org.be.manager.entity.Draft;
import org.be.manager.rad.dto.request.draft.CreateDraftRequest;
import org.be.manager.rad.dto.request.draft.UpdateDraftRequest;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.rad.dto.response.draft.DraftDetailDto;
import org.be.manager.rad.dto.response.draft.DraftSummaryDto;
import org.be.manager.rad.dto.response.draft.DraftTableDto;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.UUID;

public interface IDraftDomainService {
    List<DraftTableDto> getAllDraft();

    DraftDetailDto viewDetailDraft(UUID id);

    CreateUpdateResponse createDraft(CreateDraftRequest request, MultipartFile file);

    CreateUpdateResponse updateDraft(UUID id, UpdateDraftRequest request, MultipartFile file);

    List<DraftSummaryDto> getDraftOptionsForSketchCreate();

    DraftTableDto toDraftTableDto(Draft draft);

    DraftDetailDto toDraftDetailDto(Draft draft);
}
