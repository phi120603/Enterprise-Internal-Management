package org.be.manager.bod.service.impl.partner;

import lombok.RequiredArgsConstructor;
import org.be.manager.bod.dto.request.partner.CreatePartnerRequest;
import org.be.manager.bod.dto.request.partner.UpdatePartnerRequest;
import org.be.manager.bod.dto.response.partner.PartnerDetailResponse;
import org.be.manager.bod.dto.response.partner.PartnerTableDto;
import org.be.manager.bod.service.interfaces.partner.IPartnerDomainService;
import org.be.manager.bod.service.interfaces.partner.IPartnerPermService;
import org.be.manager.bod.service.interfaces.partner.IPartnerService;
import org.be.manager.enums.PartyType;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class PartnerService implements IPartnerService {

    private final IPartnerDomainService partnerDomainService;
    private final IPartnerPermService partnerPermService;

    @Override
    public List<PartnerTableDto> getAll() {
        partnerPermService.checkList();
        return partnerDomainService.getAll();
    }

    @Override
    public List<PartnerTableDto> getByType(PartyType type) {
        partnerPermService.checkList();
        return partnerDomainService.getByType(type);
    }

    @Override
    public CreateUpdateResponse create(CreatePartnerRequest request) {
        partnerPermService.checkCreate();
        return partnerDomainService.create(request);
    }

    @Override
    public PartnerDetailResponse getById(UUID id) {
        partnerPermService.checkGetById(id);
        return partnerDomainService.getById(id);
    }

    @Override
    public CreateUpdateResponse update(UUID id, UpdatePartnerRequest request) {
        partnerPermService.checkUpdate(id);
        return partnerDomainService.update(id, request);
    }
}