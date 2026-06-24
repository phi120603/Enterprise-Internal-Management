package org.be.manager.application.service.interfaces.softgrn;

import org.be.manager.application.dto.request.softgrn.CreateSoftGrnRequest;
import org.be.manager.application.dto.request.softgrn.UpdateSoftGrnRequest;
import org.be.manager.application.dto.response.softgrn.SoftGrnCreateContextResponse;
import org.be.manager.application.dto.response.softgrn.SoftGrnDetailResponse;
import org.be.manager.application.dto.response.softgrn.SoftGrnTableResponse;
import org.be.manager.application.dto.response.softgrn.SoftGrnUpdateContextResponse;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchDetailResponse;
import org.be.manager.shared.dto.response.CreateUpdateResponse;

import java.util.UUID;

public interface ISoftGrnService {

    SoftGrnTableResponse listAll(String titleFilter);

    SoftGrnDetailResponse getById(UUID id);

    SoftGrnDetailResponse viewDetailSoftGrnByApplicationId(UUID id);

    SoftGrnCreateContextResponse getSoftGrnCreateContext();

    SoftGrnUpdateContextResponse getSoftGrnUpdateContext(UUID id);

    CreateUpdateResponse create(CreateSoftGrnRequest request);

    CreateUpdateResponse update(UUID id, UpdateSoftGrnRequest request);

    CreateUpdateResponse approve(UUID id, String comment);

    CreateUpdateResponse reject(UUID id, String comment);

    SoftGrnDetailResponse buildDetailResponse(UUID id);

    TechnicalSketchDetailResponse getSketchDetailForCreate(UUID id);

}
