package org.be.manager.bod.service.impl.vendor;

import lombok.RequiredArgsConstructor;
import org.be.manager.shared.dto.response.UserResponse;
import org.be.manager.application.repository.RecordRepository;
import org.be.manager.bod.dto.request.vendor.CreateVendorRequest;
import org.be.manager.bod.dto.request.vendor.UpdateVendorRequest;
import org.be.manager.bod.dto.response.vendor.VendorDetailDto;
import org.be.manager.bod.dto.response.vendor.VendorDetailResponse;
import org.be.manager.bod.dto.response.vendor.VendorSummaryDto;
import org.be.manager.bod.dto.response.vendor.VendorTableDto;
import org.be.manager.bod.repository.PartyRepository;
import org.be.manager.bod.service.interfaces.vendor.IVendorDomainService;
import org.be.manager.entity.Item;
import org.be.manager.entity.MaterialSubcontractorSource;
import org.be.manager.entity.Party;
import org.be.manager.entity.Record;
import org.be.manager.entity.Users;
import org.be.manager.enums.ApplicationStatus;
import org.be.manager.enums.ObjectType;
import org.be.manager.enums.PartyStatus;
import org.be.manager.enums.PartyType;
import org.be.manager.bod.exception.BodErrorCode;
import org.be.manager.exception.AppException;
import org.be.manager.imagesCloudinary.service.impl.ImageService;
import org.be.manager.inventory.repository.MaterialSubcontractorSourceRepository;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.ZoneOffset;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class VendorDomainService implements IVendorDomainService {

    private static final DateTimeFormatter ISO = DateTimeFormatter.ISO_OFFSET_DATE_TIME;

    private final PartyRepository partyRepository;
    private final RecordRepository recordRepository;
    private final MaterialSubcontractorSourceRepository materialSubcontractorSourceRepository;
    private final ImageService imageService;

    @Override
    public List<VendorTableDto> getAll() {
        return partyRepository.findAll()
                .stream()
                .map(this::toTableDto)
                .toList();
    }

        @Override
        public List<VendorSummaryDto> getAllVendorSummaries() {
        return partyRepository.findAll().stream()
            .filter(p -> p.getPartyStatus() == PartyStatus.ACTIVE)
            .map(
                p ->
                    new VendorSummaryDto(
                        p.getId(),
                        p.getPartyType() != null ? p.getPartyType() : PartyType.SUBCONTRACTOR,
                        p.getPartyName()))
            .toList();
        }

    @Override
    public List<VendorTableDto> getByType(PartyType type) {
        return partyRepository.findByPartyType(type)
                .stream()
                .filter(p -> p.getPartyStatus() == PartyStatus.ACTIVE)
                .map(this::toTableDto)
                .toList();
    }

    @Override
    public CreateUpdateResponse create(CreateVendorRequest req) {
        Party party = new Party();
        party.setPartyName(req.getName());
        party.setPartyNumberPhone(req.getPhone());
        party.setPartyAddress(req.getAddress());
        party.setDescription(req.getDescription());
        party.setPartyType(PartyType.valueOf(req.getType().trim().toUpperCase()));
        party.setPartyStatus(PartyStatus.ACTIVE);
        party.setCreateAt(LocalDate.now());

        Party saved = partyRepository.save(party);
        return new CreateUpdateResponse(saved.getId());
    }

    @Override
    public VendorDetailResponse getVendorDetail(UUID id) {
        Party party = partyRepository.findById(id)
                .orElseThrow(() -> new AppException(BodErrorCode.VENDOR_NOT_FOUND, "Không tìm thấy nhà cung cấp"));

        List<VendorDetailDto.VendorRecordDto> records =
                recordRepository.findLinkedByVendorPartyId(id).stream()
                        .map(this::toVendorRecordDto)
                        .toList();

        List<VendorDetailDto.VendorItemSourceDto> itemSources =
                materialSubcontractorSourceRepository.findByParty_IdOrderByDeliveryDateDesc(id).stream()
                        .map(this::toVendorItemSourceDto)
                        .toList();

        VendorDetailDto dto = VendorDetailDto.builder()
                .id(party.getId())
                .name(party.getPartyName())
                .status(party.getPartyStatus() != null ? party.getPartyStatus().name() : PartyStatus.ACTIVE.name())
            .type(party.getPartyType() != null ? party.getPartyType() : PartyType.SUBCONTRACTOR)
                .address(party.getPartyAddress() != null ? party.getPartyAddress() : "")
                .description(party.getDescription() != null ? party.getDescription() : "")
                .phone(party.getPartyNumberPhone() != null ? party.getPartyNumberPhone() : "")
                .createdAt(party.getCreateAt())
                .records(records)
                .itemSources(itemSources)
                .build();

        return new VendorDetailResponse(dto, null);
    }

    @Override
    public CreateUpdateResponse update(UUID id, UpdateVendorRequest req) {
        Party party = partyRepository.findById(id)
                .orElseThrow(() -> new AppException(BodErrorCode.VENDOR_NOT_FOUND, "Không tìm thấy nhà cung cấp"));

        party.setPartyName(req.getName());
        party.setPartyNumberPhone(req.getPhone());
        party.setPartyAddress(req.getAddress());
        party.setDescription(req.getDescription());

        Party updated = partyRepository.save(party);
        return new CreateUpdateResponse(updated.getId());
    }

    @Override
    public CreateUpdateResponse updateVendorStatus(UUID id, PartyStatus status) {
        Party party = partyRepository.findById(id)
                .orElseThrow(() -> new AppException(BodErrorCode.VENDOR_NOT_FOUND, "Không tìm thấy nhà cung cấp"));
        party.setPartyStatus(status);
        partyRepository.save(party);
        return new CreateUpdateResponse(id);
    }

    @Override
    public boolean hasActiveRecords(UUID partyId) {
        return recordRepository.findLinkedByVendorPartyId(partyId).stream()
            .anyMatch(r -> r.getApplication() == null
                || (r.getApplication().getApplicationStatus() != ApplicationStatus.APPROVED
                && r.getApplication().getApplicationStatus() != ApplicationStatus.REJECTED));
    }

    private VendorTableDto toTableDto(Party p) {
        return VendorTableDto.builder()
                .id(p.getId())
                .name(p.getPartyName())
                .status(p.getPartyStatus() != null ? p.getPartyStatus().name() : PartyStatus.ACTIVE.name())
                .type(p.getPartyType() != null ? p.getPartyType() : PartyType.SUBCONTRACTOR)
                .address(p.getPartyAddress() != null ? p.getPartyAddress() : "")
                .description(p.getDescription())
                .phone(p.getPartyNumberPhone())
            .createdAt(p.getCreateAt())
                .build();
    }

    private VendorDetailDto.VendorRecordDto toVendorRecordDto(Record record) {
        Users creator = record.getApplication() != null ? record.getApplication().getUser() : null;
        UserResponse createdBy = new UserResponse(
                creator != null ? creator.getId() : null,
                creator != null && creator.getFullName() != null ? creator.getFullName() : "");

        return new VendorDetailDto.VendorRecordDto(
                record.getId(),
                record.getApplication() != null && record.getApplication().getTitle() != null
                        ? record.getApplication().getTitle()
                        : "",
                toIso(record.getApplication() != null ? record.getApplication().getCreateAt() : null),
                createdBy,
                record.getRecordType(),
                record.getApplication() != null ? record.getApplication().getApplicationStatus() : null);
    }

    private VendorDetailDto.VendorItemSourceDto toVendorItemSourceDto(MaterialSubcontractorSource src) {
        Item item = src.getItem();
        UUID itemId = item != null ? item.getId() : null;
        String imageUrl = itemId != null ? imageService.getImageUrl(itemId.toString(), ObjectType.ITEM) : null;

        return new VendorDetailDto.VendorItemSourceDto(
                itemId,
                imageUrl,
                item != null && item.getItemCode() != null ? item.getItemCode() : "",
                item != null && item.getItemName() != null ? item.getItemName() : "",
                item != null && item.getSkuCode() != null ? item.getSkuCode() : "",
                src.getPrice() != null ? src.getPrice() : 0.0,
                src.getImportedQuantity() != null ? src.getImportedQuantity() : 0,
                toIso(src.getDeliveryDate()));
    }

    private static String toIso(LocalDateTime d) {
        if (d == null) {
            return Instant.EPOCH.atOffset(ZoneOffset.UTC).format(ISO);
        }
        return d.atOffset(ZoneOffset.UTC).format(ISO);
    }

    private static String toIso(java.util.Date d) {
        if (d == null) {
            return Instant.EPOCH.atOffset(ZoneOffset.UTC).format(ISO);
        }
        return Instant.ofEpochMilli(d.getTime()).atOffset(ZoneOffset.UTC).format(ISO);
    }
}
