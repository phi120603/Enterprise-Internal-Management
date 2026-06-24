package org.be.manager.inventory.service.interfaces.warehouse;

import org.be.manager.inventory.dto.response.warehouse.WarehouseDetailPerms;
import org.be.manager.inventory.dto.response.warehouse.WarehouseTablePerms;

import java.util.UUID;

public interface IWarehousePermService {

    void checkListAll();

    void checkGetById(UUID id);

    void checkCreate();

    void checkUpdate(UUID id);

    WarehouseTablePerms buildWarehouseTablePerms();

    WarehouseDetailPerms buildWarehouseDetailPerms(UUID id);
}
