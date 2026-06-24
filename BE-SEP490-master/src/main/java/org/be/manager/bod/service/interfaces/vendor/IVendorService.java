package org.be.manager.bod.service.interfaces.vendor;

import org.be.manager.bod.dto.request.vendor.CreateVendorRequest;
import org.be.manager.bod.dto.request.vendor.UpdateVendorRequest;
import org.be.manager.bod.dto.response.vendor.UpdateVendorResponse;
import org.be.manager.bod.dto.response.vendor.VendorDetailResponse;
import org.be.manager.bod.dto.response.vendor.VendorTableResponse;
import org.be.manager.bod.dto.response.vendor.VendorUpdateContextResponse;
import org.be.manager.shared.dto.response.CreateUpdateResponse;

import java.util.UUID;

public interface IVendorService {
    VendorTableResponse listVendors(String type, String name, int page, int pageSize);

    Void getVendorCreateContext();

    CreateUpdateResponse create(CreateVendorRequest request);

    VendorDetailResponse buildDetailResponse(UUID id);

    VendorDetailResponse getVendorDetail(UUID id);

    VendorUpdateContextResponse getVendorUpdateContext(UUID id);

    UpdateVendorResponse update(UUID id, UpdateVendorRequest request);
}
