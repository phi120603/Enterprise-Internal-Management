package org.be.manager.bod.service.interfaces.vendor;

import org.be.manager.bod.dto.response.vendor.VendorDetailPerms;
import org.be.manager.bod.dto.response.vendor.VendorTablePerms;

import java.util.UUID;

public interface IVendorPermService {
    void checkList();

    void checkGetById(UUID id);

    void checkCreate();

    void checkUpdate(UUID id);

    VendorTablePerms buildTablePerms();

    VendorDetailPerms buildDetailPerms();

    boolean isPermittedToUpdateStatus();
}
