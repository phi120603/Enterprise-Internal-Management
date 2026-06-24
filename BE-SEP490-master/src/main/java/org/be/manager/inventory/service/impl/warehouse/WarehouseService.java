package org.be.manager.inventory.service.impl.warehouse;

import lombok.RequiredArgsConstructor;
import org.be.manager.inventory.dto.request.warehouse.CreateWarehouseRequest;
import org.be.manager.inventory.dto.request.warehouse.UpdateWarehouseRequest;
import org.be.manager.inventory.dto.response.warehouse.WarehouseDetailDto;
import org.be.manager.inventory.dto.response.warehouse.WarehouseTableDto;
import org.be.manager.inventory.dto.response.warehouse.WarehouseDetailResponse;
import org.be.manager.inventory.dto.response.warehouse.WarehouseTableResponse;
import org.be.manager.inventory.dto.response.warehouse.WarehouseUpdateContextResponse;
import org.be.manager.inventory.service.interfaces.warehouse.IWarehouseDomainService;
import org.be.manager.inventory.service.interfaces.warehouse.IWarehousePermService;
import org.be.manager.inventory.service.interfaces.warehouse.IWarehouseService;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.shared.dto.response.PageListResponse;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class WarehouseService implements IWarehouseService {

    private final IWarehouseDomainService warehouseDomainService;
    private final IWarehousePermService warehousePermService;

    @Override
    public WarehouseTableResponse listAll(
            String name,
            Integer page,
            Integer pageSize,
            String sortField,
            String sortDirection) {
        warehousePermService.checkListAll();
        PageListResponse<WarehouseTableDto> pageData =
                warehouseDomainService.listAll(name, page, pageSize, sortField, sortDirection);
        return new WarehouseTableResponse(pageData, warehousePermService.buildWarehouseTablePerms());
    }

    @Override
    public WarehouseDetailResponse getById(UUID id) {
        warehousePermService.checkGetById(id);
        WarehouseDetailDto warehouse = warehouseDomainService.getById(id);
        return new WarehouseDetailResponse(warehouse, warehousePermService.buildWarehouseDetailPerms(id));
    }

    @Override
    public Void getWarehouseCreateContext() {
        warehousePermService.checkCreate();
        return null;
    }

    @Override
    public WarehouseUpdateContextResponse getWarehouseUpdateContext(UUID id) {
        warehousePermService.checkUpdate(id);
        return new WarehouseUpdateContextResponse(warehouseDomainService.getById(id));
    }

    @Override
    public CreateUpdateResponse create(CreateWarehouseRequest request) {
        warehousePermService.checkCreate();
        return warehouseDomainService.create(request);
    }

    @Override
    public CreateUpdateResponse update(UUID id, UpdateWarehouseRequest request) {
        warehousePermService.checkUpdate(id);
        return warehouseDomainService.update(id, request);
    }
}
