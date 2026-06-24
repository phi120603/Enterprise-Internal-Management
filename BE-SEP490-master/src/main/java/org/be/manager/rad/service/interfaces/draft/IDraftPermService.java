package org.be.manager.rad.service.interfaces.draft;

import org.be.manager.rad.dto.response.draft.DraftDetailPerms;
import org.be.manager.rad.dto.response.draft.DraftTablePerms;

import java.util.UUID;

public interface IDraftPermService {
    void checkDraftListView();

    DraftTablePerms buildDraftTablePerms();

    void checkDraftDetailView(UUID id);

    DraftDetailPerms buildDraftDetailPerms(UUID id);

    void checkDraftCreate();

    void checkDraftUpdate(UUID id);
}
