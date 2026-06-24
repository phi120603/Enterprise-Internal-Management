package org.be.manager.inventory.service.interfaces.warehouse;

import org.be.manager.inventory.dto.request.warehouse.CreateWarehouseRequest;
import org.be.manager.inventory.dto.request.warehouse.UpdateWarehouseRequest;
import org.be.manager.inventory.dto.response.warehouse.WarehouseDetailResponse;
import org.be.manager.inventory.dto.response.warehouse.WarehouseTableResponse;
import org.be.manager.inventory.dto.response.warehouse.WarehouseUpdateContextResponse;
import org.be.manager.shared.dto.response.CreateUpdateResponse;

import java.util.UUID;

public interface IWarehouseService {

    WarehouseTableResponse listAll(
            String name,
            Integer page,
            Integer pageSize,
            String sortField,
            String sortDirection);

    WarehouseDetailResponse getById(UUID id);

    Void getWarehouseCreateContext();

    WarehouseUpdateContextResponse getWarehouseUpdateContext(UUID id);

    CreateUpdateResponse create(CreateWarehouseRequest request);

    CreateUpdateResponse update(UUID id, UpdateWarehouseRequest request);
}
