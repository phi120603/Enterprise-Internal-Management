package org.be.manager.application.service.interfaces.replacementorder;

import org.be.manager.application.dto.request.replacementorder.CreateReplacementOrderRequest;
import org.be.manager.application.dto.request.replacementorder.UpdateReplacementOrderRequest;
import org.be.manager.application.dto.response.replacementorder.ReplacementOrderDetailDto;
import org.be.manager.application.dto.response.replacementorder.ReplacementOrderSummaryDto;
import org.be.manager.application.dto.response.replacementorder.ReplacementOrderTableDto;
import org.be.manager.shared.dto.response.CreateUpdateResponse;

import java.util.List;
import java.util.UUID;

public interface IReplacementOrderDomainService {
    List<ReplacementOrderTableDto> listAll(String titleFilter);

    List<ReplacementOrderSummaryDto> getReplacementOrderSummariesForSoftGrnCreate();

    ReplacementOrderDetailDto getById(UUID id);

    ReplacementOrderDetailDto viewDetailReplacementOrderByApplicationId(UUID id);

    void checkUpdate(UUID id);

    CreateUpdateResponse create(CreateReplacementOrderRequest request);

    CreateUpdateResponse update(UUID id, UpdateReplacementOrderRequest request);

    CreateUpdateResponse approve(UUID id, String comment);

    CreateUpdateResponse reject(UUID id, String comment);
}
