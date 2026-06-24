package org.be.manager.bod.service.interfaces.partner;

import org.be.manager.bod.dto.request.partner.CreatePartnerRequest;
import org.be.manager.bod.dto.request.partner.UpdatePartnerRequest;
import org.be.manager.bod.dto.response.partner.PartnerDetailResponse;
import org.be.manager.bod.dto.response.partner.PartnerTableDto;
import org.be.manager.enums.PartyType;
import org.be.manager.shared.dto.response.CreateUpdateResponse;

import java.util.List;
import java.util.UUID;

public interface IPartnerDomainService {
    List<PartnerTableDto> getAll();

    List<PartnerTableDto> getByType(PartyType type);

    CreateUpdateResponse create(CreatePartnerRequest request);

    PartnerDetailResponse getById(UUID id);

    CreateUpdateResponse update(UUID id, UpdatePartnerRequest request);
}