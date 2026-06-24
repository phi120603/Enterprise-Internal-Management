package org.be.manager.application.service.interfaces.replacementorder;

import org.be.manager.application.dto.request.replacementorder.CreateReplacementOrderRequest;
import org.be.manager.application.dto.request.replacementorder.UpdateReplacementOrderRequest;
import org.be.manager.application.dto.response.replacementorder.ReplacementOrderCreateContextResponse;
import org.be.manager.application.dto.response.replacementorder.ReplacementOrderDetailResponse;
import org.be.manager.application.dto.response.replacementorder.ReplacementOrderTableResponse;
import org.be.manager.application.dto.response.replacementorder.ReplacementOrderUpdateContextResponse;
import org.be.manager.application.dto.response.softgrn.SoftGrnDetailResponse;
import org.be.manager.shared.dto.response.CreateUpdateResponse;

import java.util.UUID;

public interface IReplacementOrderService {
    ReplacementOrderTableResponse listAll(String titleFilter);

    ReplacementOrderCreateContextResponse getReplacementOrderCreateContext();

    ReplacementOrderDetailResponse getById(UUID id);

    ReplacementOrderDetailResponse viewDetailReplacementOrderByApplicationId(UUID id);

    ReplacementOrderUpdateContextResponse getReplacementOrderUpdateContext(UUID id);

    CreateUpdateResponse create(CreateReplacementOrderRequest request);

    CreateUpdateResponse update(UUID id, UpdateReplacementOrderRequest request);

    CreateUpdateResponse approve(UUID id, String comment);

    CreateUpdateResponse reject(UUID id, String comment);

    SoftGrnDetailResponse getSoftGrnDetailForCreate(UUID id);
}
