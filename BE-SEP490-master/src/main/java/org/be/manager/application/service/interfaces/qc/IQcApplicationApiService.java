package org.be.manager.application.service.interfaces.qc;

import org.be.manager.application.dto.request.qc.CreateQcRequest;
import org.be.manager.application.dto.request.qc.UpdateQcRequest;
import org.be.manager.application.dto.response.qc.QcCreateContextResponse;
import org.be.manager.application.dto.response.qc.QcDetailResponse;
import org.be.manager.application.dto.response.qc.QcTableResponse;
import org.be.manager.application.dto.response.qc.QcUpdateContextResponse;
import org.be.manager.application.dto.response.softgrn.SoftGrnDetailResponse;
import org.be.manager.shared.dto.response.CreateUpdateResponse;

import java.util.UUID;

public interface IQcApplicationApiService {
    QcTableResponse list(String title, Integer page, Integer pageSize, String sortField, String sortDirection);

    QcCreateContextResponse getQcCreateContext();

    CreateUpdateResponse createFromSoftGrn(CreateQcRequest req);

    QcDetailResponse getDetail(UUID qcId);

    QcDetailResponse viewDetailQcByApplicationId(UUID applicationId);

    QcUpdateContextResponse getQcUpdateContext(UUID id);

    CreateUpdateResponse update(UUID id, UpdateQcRequest req);

    CreateUpdateResponse approve(UUID qcId, String comment);

    CreateUpdateResponse reject(UUID qcId, String comment);

    SoftGrnDetailResponse getSoftGrnDetailForCreate(UUID id);

    QcDetailResponse buildDetailResponse(UUID id);
}
