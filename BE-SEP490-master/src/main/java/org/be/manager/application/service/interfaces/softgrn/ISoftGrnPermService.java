package org.be.manager.application.service.interfaces.softgrn;

import org.be.manager.application.dto.response.softgrn.SoftGrnDetailPerms;
import org.be.manager.application.dto.response.softgrn.SoftGrnTablePerms;
import org.be.manager.enums.ApplicationStatus;

import java.util.UUID;

public interface ISoftGrnPermService {

    void checkListAll();

    void checkGetById(UUID id);

    void checkViewByApplicationId(UUID id);

    void checkCreate();

    void checkUpdate(UUID id);

    SoftGrnTablePerms buildSoftGrnTablePerms();

    SoftGrnDetailPerms buildSoftGrnDetailPerms(int currentStep, ApplicationStatus applicationStatus);
}
