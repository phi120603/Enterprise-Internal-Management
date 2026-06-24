package org.be.manager.application.service.interfaces.outboundnote;

import org.be.manager.application.dto.response.outboundnote.OutboundNoteDetailPerms;
import org.be.manager.application.dto.response.outboundnote.OutboundNoteTablePerms;
import org.be.manager.enums.ApplicationStatus;

import java.util.UUID;

public interface IOutboundNotePermService {
    void checkListAll();

    void checkGetById(UUID id);

    void checkViewByApplicationId(UUID appId);

    void checkCreate();

    void checkUpdate(UUID id);

    void checkApprove(UUID id);

    void checkReject(UUID id);

    OutboundNoteTablePerms buildOutboundNoteTablePerms();

    OutboundNoteDetailPerms buildOutboundNoteDetailPerms(int currentStep, ApplicationStatus applicationStatus);
}
