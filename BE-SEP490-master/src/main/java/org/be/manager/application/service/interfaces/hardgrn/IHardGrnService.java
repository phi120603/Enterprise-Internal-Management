package org.be.manager.application.service.interfaces.hardgrn;

import org.be.manager.application.dto.request.hardgrn.CreateHardGrnRequest;
import org.be.manager.application.dto.request.hardgrn.UpdateHardGrnRequest;
import org.be.manager.application.dto.response.hardgrn.HardGrnCreateContextResponse;
import org.be.manager.application.dto.response.hardgrn.HardGrnDetailResponse;
import org.be.manager.application.dto.response.hardgrn.HardGrnTableResponse;
import org.be.manager.application.dto.response.hardgrn.HardGrnUpdateContextResponse;
import org.be.manager.application.dto.response.softgrn.SoftGrnDetailResponse;
import org.be.manager.entity.Application;
import org.be.manager.shared.dto.response.CreateUpdateResponse;

import java.util.UUID;

public interface IHardGrnService {
    HardGrnTableResponse listAll(String titleFilter);

    HardGrnCreateContextResponse getHardGrnCreateContext();

    HardGrnDetailResponse getById(UUID id);

    HardGrnDetailResponse viewDetailHardGrnByApplicationId(UUID id);

    HardGrnUpdateContextResponse getHardGrnUpdateContext(UUID id);

    CreateUpdateResponse create(CreateHardGrnRequest request);

    CreateUpdateResponse update(UUID id, UpdateHardGrnRequest request);

    void syncInventoryOnApproval(Application application);

    void requireHardGrnApproved(org.be.manager.entity.HardGrn hardGrn);

    CreateUpdateResponse approve(java.util.UUID id, String comment);

    CreateUpdateResponse reject(java.util.UUID id, String comment);

    SoftGrnDetailResponse getSoftGrnDetailForCreate(UUID id);

    HardGrnDetailResponse buildDetailResponse(UUID id);
}
