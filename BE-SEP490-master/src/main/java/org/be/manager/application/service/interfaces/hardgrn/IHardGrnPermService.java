package org.be.manager.application.service.interfaces.hardgrn;

import org.be.manager.application.dto.response.hardgrn.HardGrnDetailPerms;
import org.be.manager.application.dto.response.hardgrn.HardGrnTablePerms;
import org.be.manager.enums.ApplicationStatus;

import java.util.UUID;

public interface IHardGrnPermService {
    void checkListAll();

    void checkGetById(UUID id);

    void checkViewByApplicationId(UUID appId);

    void checkCreate();

    void checkUpdate(UUID id);

    void checkApprove(UUID id);

    void checkReject(UUID id);

    HardGrnTablePerms buildHardGrnTablePerms();

    HardGrnDetailPerms buildHardGrnDetailPerms(int currentStep, ApplicationStatus applicationStatus);
}
