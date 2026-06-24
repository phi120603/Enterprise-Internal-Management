package org.be.manager.rad.service.impl.draft;

import lombok.RequiredArgsConstructor;
import org.be.manager.rad.dto.request.draft.CreateDraftRequest;
import org.be.manager.rad.dto.request.draft.UpdateDraftRequest;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.rad.dto.response.draft.DraftCreateContextResponse;
import org.be.manager.rad.dto.response.draft.DraftTableResponse;
import org.be.manager.rad.dto.response.draft.DraftDetailResponse;
import org.be.manager.rad.dto.response.draft.DraftUpdateContextResponse;
import org.be.manager.rad.service.interfaces.draft.IDraftDomainService;
import org.be.manager.rad.service.interfaces.draft.IDraftPermService;
import org.be.manager.rad.service.interfaces.draft.IDraftService;
import org.be.manager.rad.service.interfaces.drawing.IDrawingDomainService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class DraftService implements IDraftService {

    @Autowired
    private final IDraftDomainService draftDomainService;

    @Autowired
    private final IDraftPermService draftPermService;

    @Autowired
    private final IDrawingDomainService drawingDomainService;

    @Override
    public DraftTableResponse getAllDraft() {
        draftPermService.checkDraftListView();
        return new DraftTableResponse(
                draftDomainService.getAllDraft(),
                draftPermService.buildDraftTablePerms()
        );
    }

    @Override
    public DraftDetailResponse viewDetailDraft(UUID id) {
        draftPermService.checkDraftDetailView(id);
        return new DraftDetailResponse(
                draftDomainService.viewDetailDraft(id),
                draftPermService.buildDraftDetailPerms(id)
        );
    }

    @Override
    public CreateUpdateResponse createDraft(CreateDraftRequest request, MultipartFile file) {
        draftPermService.checkDraftCreate();
        return draftDomainService.createDraft(request, file);
    }

    @Override
    public CreateUpdateResponse updateDraft(UUID id, UpdateDraftRequest request, MultipartFile file) {
        draftPermService.checkDraftUpdate(id);
        return draftDomainService.updateDraft(id, request, file);
    }

    @Override
    public DraftCreateContextResponse getDraftCreateContext() {
        draftPermService.checkDraftCreate();
        return new DraftCreateContextResponse(drawingDomainService.getDrawingOptionsForDraftCreate());
    }

    @Override
    public DraftUpdateContextResponse getDraftUpdateContext(UUID id) {
        draftPermService.checkDraftUpdate(id);
        return new DraftUpdateContextResponse(draftDomainService.viewDetailDraft(id));
    }
}
