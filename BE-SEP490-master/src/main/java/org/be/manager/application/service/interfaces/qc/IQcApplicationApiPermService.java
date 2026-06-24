package org.be.manager.application.service.interfaces.qc;

import org.be.manager.application.dto.response.qc.QcDetailPerms;
import org.be.manager.application.dto.response.qc.QcTablePerms;
import org.be.manager.enums.ApplicationStatus;

import java.util.UUID;

public interface IQcApplicationApiPermService {
    void checkList();

    void checkCreateLegacy();

    void checkCreateFromSoftGrn();

    void checkGetDetail(UUID id);

    void checkViewByApplicationId(UUID appId);

    void checkUpdate(UUID id);

    void checkApprove(UUID id);

    void checkReject(UUID id);

    QcTablePerms buildQcTablePerms();

    QcDetailPerms buildQcDetailPerms(int currentStep, ApplicationStatus applicationStatus);
}
