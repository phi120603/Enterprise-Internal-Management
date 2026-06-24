package org.be.manager.application.service.interfaces.softgrn;

import org.be.manager.application.dto.request.softgrn.CreateSoftGrnRequest;
import org.be.manager.application.dto.request.softgrn.UpdateSoftGrnRequest;
import org.be.manager.application.dto.response.softgrn.SoftGrnDetailDto;
import org.be.manager.application.dto.response.softgrn.SoftGrnSummaryDto;
import org.be.manager.application.dto.response.softgrn.SoftGrnTableDto;
import org.be.manager.shared.dto.response.CreateUpdateResponse;

import java.util.List;
import java.util.UUID;

public interface ISoftGrnDomainService {

    List<SoftGrnTableDto> listAll(String titleFilter);

    List<SoftGrnSummaryDto> getSoftGrnSummariesForQcCreate();

    List<SoftGrnSummaryDto> getSoftGrnSummariesForReplacementOrderCreate();

    List<SoftGrnSummaryDto> getSoftGrnSummariesForHardGrnCreate();

    SoftGrnDetailDto getById(UUID id);

    SoftGrnDetailDto viewDetailSoftGrnByApplicationId(UUID id);

    void checkUpdate(UUID id);

    CreateUpdateResponse create(CreateSoftGrnRequest request);

    CreateUpdateResponse update(UUID id, UpdateSoftGrnRequest request);

    CreateUpdateResponse approve(UUID id, String comment);

    CreateUpdateResponse reject(UUID id, String comment);

    void requireSoftGrnApproved(org.be.manager.entity.SoftGrn softGrn);

    void ensureSkuAvailableForFlow(String skuCode, UUID currentSoftGrnId);
}
