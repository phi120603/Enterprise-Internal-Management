package org.be.manager.bod.service.impl.vendor;

import lombok.RequiredArgsConstructor;
import org.be.manager.bod.dto.request.vendor.CreateVendorRequest;
import org.be.manager.bod.dto.request.vendor.UpdateVendorRequest;
import org.be.manager.bod.dto.response.vendor.UpdateVendorResponse;
import org.be.manager.bod.dto.response.vendor.VendorDetailResponse;
import org.be.manager.bod.dto.response.vendor.VendorTableDto;
import org.be.manager.bod.dto.response.vendor.VendorTableResponse;
import org.be.manager.bod.dto.response.vendor.VendorUpdateContextResponse;
import org.be.manager.bod.service.interfaces.vendor.IVendorDomainService;
import org.be.manager.bod.service.interfaces.vendor.IVendorPermService;
import org.be.manager.bod.service.interfaces.vendor.IVendorService;
import org.be.manager.enums.PartyStatus;
import org.be.manager.enums.PartyType;
import org.be.manager.exception.BadHttpRequestException;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.shared.dto.response.PageListResponse;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class VendorService implements IVendorService {

    private final IVendorDomainService vendorDomainService;
    private final IVendorPermService vendorPermService;

    @Override
    public VendorTableResponse listVendors(String type, String name, int page, int pageSize) {
        vendorPermService.checkList();

        PartyType filterType = parsePartyTypeLoose(type);
        List<VendorTableDto> source = filterType != null
                ? vendorDomainService.getByType(filterType)
                : vendorDomainService.getAll();

        var stream = source.stream();
        if (name != null && !name.isBlank()) {
            String needle = name.trim().toLowerCase();
            stream = stream.filter(v -> v.getName() != null && v.getName().toLowerCase().contains(needle));
        }
        List<VendorTableDto> filtered = stream.toList();

        int from = Math.max(0, (page - 1) * pageSize);
        int to = Math.min(from + pageSize, filtered.size());
        List<VendorTableDto> slice = filtered.subList(from, to);

        return new VendorTableResponse(
                new PageListResponse<>(slice, filtered.size()),
                vendorPermService.buildTablePerms()
        );
    }

    @Override
    public Void getVendorCreateContext() {
        vendorPermService.checkCreate();
        return null;
    }

    @Override
    public CreateUpdateResponse create(CreateVendorRequest request) {
        vendorPermService.checkCreate();

        PartyType pt = parsePartyTypeStrict(request.getType());
        if (pt == null) {
            throw new BadHttpRequestException("type phải là SUBCONTRACTOR hoặc SUPPLIER");
        }

        return vendorDomainService.create(request);
    }

    @Override
    public VendorDetailResponse buildDetailResponse(UUID id) {
        VendorDetailResponse response = vendorDomainService.getVendorDetail(id);
        response.setPerms(vendorPermService.buildDetailPerms());
        return response;
    }

    @Override
    public VendorDetailResponse getVendorDetail(UUID id) {
        vendorPermService.checkGetById(id);
        return buildDetailResponse(id);
    }

    @Override
    public VendorUpdateContextResponse getVendorUpdateContext(UUID id) {
        vendorPermService.checkUpdate(id);
        boolean isPermittedToUpdateStatus = vendorPermService.isPermittedToUpdateStatus();
        boolean hasActiveRecords = vendorDomainService.hasActiveRecords(id);
        boolean canUpdateStatus = isPermittedToUpdateStatus && !hasActiveRecords;
        return new VendorUpdateContextResponse(
                vendorDomainService.getVendorDetail(id).getVendor(),
                canUpdateStatus,
                isPermittedToUpdateStatus,
                hasActiveRecords
        );
    }

    @Override
    public UpdateVendorResponse update(UUID id, UpdateVendorRequest request) {
        vendorPermService.checkUpdate(id);

        PartyStatus targetStatus = parsePartyStatusStrict(request.getStatus());
        if (targetStatus == null) {
            throw new BadHttpRequestException("status phải là ACTIVE hoặc INACTIVE");
        }

        PartyStatus currentStatus = parsePartyStatusStrict(vendorDomainService.getVendorDetail(id).getVendor().getStatus());
        boolean isStatusChangeRequested = currentStatus == null || currentStatus != targetStatus;

        vendorDomainService.update(id, request);
        UpdateVendorResponse response = new UpdateVendorResponse(id);

        if (request.isUpdatingStatus() || isStatusChangeRequested) {
            handleStatusUpdate(id, targetStatus, response);
        }

        return response;
    }

    private void handleStatusUpdate(UUID vendorId, PartyStatus targetStatus, UpdateVendorResponse response) {
        if (!vendorPermService.isPermittedToUpdateStatus()) {
            response.setStatusUpdateApplied(false);
            response.setStatusWarningCode("STATUS_UPDATE_PERMISSION_DENIED");
            response.setStatusWarningMessage("You do not have permission to update vendor status.");
            return;
        }
        if (targetStatus == PartyStatus.INACTIVE && vendorDomainService.hasActiveRecords(vendorId)) {
            response.setStatusUpdateApplied(false);
            response.setStatusWarningCode("STATUS_UPDATE_ACTIVE_RECORD_EXISTS");
            response.setStatusWarningMessage("Cannot change vendor status while there are active records.");
            return;
        }
        vendorDomainService.updateVendorStatus(vendorId, targetStatus);
        response.setStatusUpdateApplied(true);
}

    private PartyType parsePartyTypeLoose(String raw) {
        if (raw == null || raw.isBlank()) return null;
        return parsePartyTypeStrict(raw);
    }

    private PartyType parsePartyTypeStrict(String raw) {
        if (raw == null || raw.isBlank()) return null;
        String u = raw.trim().toUpperCase();
        if ("SUBCONTRACTOR".equals(u)) return PartyType.SUBCONTRACTOR;
        if ("SUPPLIER".equals(u)) return PartyType.SUPPLIER;
        return null;
    }

    private PartyStatus parsePartyStatusStrict(String raw) {
        if (raw == null || raw.isBlank()) return null;
        String u = raw.trim().toUpperCase();
        if ("ACTIVE".equals(u)) return PartyStatus.ACTIVE;
        if ("INACTIVE".equals(u)) return PartyStatus.INACTIVE;
        return null;
    }
}
