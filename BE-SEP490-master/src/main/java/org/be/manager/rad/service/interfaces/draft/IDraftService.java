package org.be.manager.rad.service.interfaces.draft;

import org.be.manager.rad.dto.request.draft.CreateDraftRequest;
import org.be.manager.rad.dto.request.draft.UpdateDraftRequest;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.rad.dto.response.draft.DraftCreateContextResponse;
import org.be.manager.rad.dto.response.draft.DraftTableResponse;
import org.be.manager.rad.dto.response.draft.DraftDetailResponse;
import org.be.manager.rad.dto.response.draft.DraftUpdateContextResponse;
import org.springframework.web.multipart.MultipartFile;

import java.util.UUID;

public interface IDraftService {
    DraftTableResponse getAllDraft();

    DraftDetailResponse viewDetailDraft(UUID id);

    CreateUpdateResponse createDraft(CreateDraftRequest request, MultipartFile file);

    CreateUpdateResponse updateDraft(UUID id, UpdateDraftRequest request, MultipartFile file);

    DraftCreateContextResponse getDraftCreateContext();

    DraftUpdateContextResponse getDraftUpdateContext(UUID id);
}
