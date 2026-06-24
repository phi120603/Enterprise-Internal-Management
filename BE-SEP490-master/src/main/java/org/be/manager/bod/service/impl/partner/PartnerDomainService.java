package org.be.manager.bod.service.impl.partner;

import lombok.RequiredArgsConstructor;
import org.be.manager.bod.dto.request.partner.CreatePartnerRequest;
import org.be.manager.bod.dto.request.partner.UpdatePartnerRequest;
import org.be.manager.bod.dto.response.partner.PartnerDetailDto;
import org.be.manager.bod.dto.response.partner.PartnerDetailPerms;
import org.be.manager.bod.dto.response.partner.PartnerDetailResponse;
import org.be.manager.bod.dto.response.partner.PartnerTableDto;
import org.be.manager.bod.repository.PartyRepository;
import org.be.manager.bod.service.interfaces.partner.IPartnerDomainService;
import org.be.manager.entity.Party;
import org.be.manager.enums.PartyStatus;
import org.be.manager.enums.PartyType;
import org.be.manager.bod.exception.BodErrorCode;
import org.be.manager.exception.AppException;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class PartnerDomainService implements IPartnerDomainService {

    private final PartyRepository partyRepository;

    @Override
    public List<PartnerTableDto> getAll() {
        return partyRepository.findAll()
                .stream()
                .filter(p -> p.getPartyStatus() == PartyStatus.ACTIVE)
                .map(this::toTableDto)
                .toList();
    }

    @Override
    public List<PartnerTableDto> getByType(PartyType type) {
        return partyRepository.findByPartyType(type)
                .stream()
                .filter(p -> p.getPartyStatus() == PartyStatus.ACTIVE)
                .map(this::toTableDto)
                .toList();
    }

    @Override
    public CreateUpdateResponse create(CreatePartnerRequest req) {
        Party party = new Party();
        party.setPartyName(req.getPartyName());
        party.setPartyEmail(req.getPartyEmail());
        party.setPartyNumberPhone(req.getPartyNumberPhone());
        party.setPartyAddress(req.getPartyAddress());
        party.setDescription(req.getDescription());
        party.setPartyType(req.getPartyType());
        party.setPartyStatus(req.getPartyStatus());
        party.setPartyStatus(PartyStatus.ACTIVE);
        party.setCreateAt(LocalDate.now());

        Party saved = partyRepository.save(party);
        return new CreateUpdateResponse(saved.getId());
    }

    @Override
    public PartnerDetailResponse getById(UUID id) {
        Party party = partyRepository.findById(id)
                .orElseThrow(() -> new AppException(BodErrorCode.PARTNER_NOT_FOUND, "Không tìm thấy đối tác"));

        return toDetailResponse(party);
    }

    @Override
    public CreateUpdateResponse update(UUID id, UpdatePartnerRequest req) {
        Party party = partyRepository.findById(id)
                .orElseThrow(() -> new AppException(BodErrorCode.PARTNER_NOT_FOUND, "Không tìm thấy đối tác"));

        party.setPartyName(req.getPartyName());
        party.setPartyEmail(req.getPartyEmail());
        party.setPartyNumberPhone(req.getPartyNumberPhone());
        party.setPartyAddress(req.getPartyAddress());
        party.setDescription(req.getDescription());
        party.setPartyStatus(req.getPartyStatus());
        party.setPartyStatus(PartyStatus.ACTIVE);
        party.setPartyStatus(PartyStatus.ACTIVE);

        Party updated = partyRepository.save(party);
        return new CreateUpdateResponse(updated.getId());
    }

    private PartnerTableDto toTableDto(Party p) {
        return PartnerTableDto.builder()
                .id(p.getId())
                .partyName(p.getPartyName())
                .partyAddress(p.getPartyAddress())
                .partyNumberPhone(p.getPartyNumberPhone())
                .partyEmail(p.getPartyEmail())
                .description(p.getDescription())
                .partyType(p.getPartyType())
                .partyStatus(p.getPartyStatus())
                .createAt(p.getCreateAt())
                .build();
    }

    private PartnerDetailResponse toDetailResponse(Party p) {
        PartnerDetailDto dto = PartnerDetailDto.builder()
                .id(p.getId())
                .partyName(p.getPartyName())
                .partyAddress(p.getPartyAddress())
                .partyNumberPhone(p.getPartyNumberPhone())
                .partyEmail(p.getPartyEmail())
                .description(p.getDescription())
                .partyType(p.getPartyType())
                .partyStatus(p.getPartyStatus())
                .createAt(p.getCreateAt())
                .build();

        return new PartnerDetailResponse(dto, new PartnerDetailPerms(true));
    }
}