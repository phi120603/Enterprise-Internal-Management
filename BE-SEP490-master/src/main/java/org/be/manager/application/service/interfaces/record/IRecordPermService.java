package org.be.manager.application.service.interfaces.record;

import org.be.manager.application.dto.response.record.RecordDetailPerms;
import org.be.manager.application.dto.response.record.RecordTablePerms;

import java.util.UUID;

public interface IRecordPermService {
    void checkList();

    void checkGetById(UUID id);

    void checkViewByApplicationId(UUID appId);

    void checkCreate();

    void checkApprove(UUID id);

    void checkReject(UUID id);

    RecordTablePerms buildRecordTablePerms();

    RecordDetailPerms buildRecordDetailPerms(int currentStep);
}
