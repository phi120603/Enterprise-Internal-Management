package org.be.manager.application.service.interfaces.qc;

import org.be.manager.application.dto.request.qc.CreateQcRequest;
import org.be.manager.application.dto.request.qc.UpdateQcRequest;
import org.be.manager.application.dto.response.qc.QcDetailDto;
import org.be.manager.application.dto.response.qc.QcSummaryDto;
import org.be.manager.application.dto.response.qc.QcTableDto;
import org.be.manager.shared.dto.response.CreateUpdateResponse;

import java.util.List;
import java.util.UUID;

public interface IQcApplicationApiDomainService {
    List<QcTableDto> list(String title, Integer page, Integer pageSize, String sortField, String sortDirection);

    CreateUpdateResponse createFromSoftGrn(CreateQcRequest req);

    QcDetailDto getDetail(UUID qcId);

    QcDetailDto viewDetailQcByApplicationId(UUID applicationId);

    void checkUpdate(UUID id);

    CreateUpdateResponse update(UUID id, UpdateQcRequest req);

    CreateUpdateResponse approve(UUID qcId, String comment);

    CreateUpdateResponse reject(UUID qcId, String comment);

    List<QcSummaryDto> getMaterialTestQcSummaries();
}
