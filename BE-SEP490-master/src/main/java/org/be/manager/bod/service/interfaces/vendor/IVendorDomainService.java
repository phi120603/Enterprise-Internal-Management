package org.be.manager.bod.service.interfaces.vendor;

import org.be.manager.bod.dto.request.vendor.CreateVendorRequest;
import org.be.manager.bod.dto.request.vendor.UpdateVendorRequest;
import org.be.manager.bod.dto.response.vendor.VendorDetailResponse;
import org.be.manager.bod.dto.response.vendor.VendorSummaryDto;
import org.be.manager.bod.dto.response.vendor.VendorTableDto;
import org.be.manager.enums.PartyStatus;
import org.be.manager.enums.PartyType;
import org.be.manager.shared.dto.response.CreateUpdateResponse;

import java.util.List;
import java.util.UUID;

public interface IVendorDomainService {
    List<VendorTableDto> getAll();

    List<VendorSummaryDto> getAllVendorSummaries();

    List<VendorTableDto> getByType(PartyType type);

    CreateUpdateResponse create(CreateVendorRequest request);

    VendorDetailResponse getVendorDetail(UUID id);

    CreateUpdateResponse update(UUID id, UpdateVendorRequest request);

    CreateUpdateResponse updateVendorStatus(UUID id, PartyStatus status);

    boolean hasActiveRecords(UUID partyId);
}
