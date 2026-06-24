package org.be.manager.application.service.interfaces.hardgrn;

import org.be.manager.application.dto.request.hardgrn.CreateHardGrnRequest;
import org.be.manager.application.dto.request.hardgrn.UpdateHardGrnRequest;
import org.be.manager.application.dto.response.hardgrn.HardGrnDetailDto;
import org.be.manager.application.dto.response.hardgrn.HardGrnSummaryDto;
import org.be.manager.application.dto.response.hardgrn.HardGrnTableDto;
import org.be.manager.entity.Application;
import org.be.manager.entity.HardGrn;
import org.be.manager.shared.dto.response.CreateUpdateResponse;

import java.util.List;
import java.util.UUID;

public interface IHardGrnDomainService {
    List<HardGrnTableDto> listAll(String titleFilter);

    List<HardGrnSummaryDto> getApprovedOutboundNoteCandidates();

    HardGrnDetailDto getById(UUID id);

    HardGrnDetailDto viewDetailHardGrnByApplicationId(UUID id);

    void checkUpdate(UUID id);

    CreateUpdateResponse create(CreateHardGrnRequest request);

    CreateUpdateResponse update(UUID id, UpdateHardGrnRequest request);

    void syncInventoryOnApproval(Application application);

    void requireHardGrnApproved(HardGrn hardGrn);

    CreateUpdateResponse approve(UUID id, String comment);

    CreateUpdateResponse reject(UUID id, String comment);
}
