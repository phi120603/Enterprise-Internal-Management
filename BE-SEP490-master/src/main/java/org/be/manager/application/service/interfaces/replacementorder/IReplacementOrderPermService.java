package org.be.manager.application.service.interfaces.replacementorder;

import org.be.manager.application.dto.response.replacementorder.ReplacementOrderDetailPerms;
import org.be.manager.application.dto.response.replacementorder.ReplacementOrderTablePerms;
import org.be.manager.enums.ApplicationStatus;

import java.util.UUID;

public interface IReplacementOrderPermService {
    void checkListAll();

    void checkGetById(UUID id);

    void checkViewByApplicationId(UUID appId);

    void checkCreate();

    void checkUpdate(UUID id);

    void checkApprove(UUID id);

    void checkReject(UUID id);

    ReplacementOrderTablePerms buildReplacementOrderTablePerms();

    ReplacementOrderDetailPerms buildReplacementOrderDetailPerms(int currentStep, ApplicationStatus applicationStatus);
}
