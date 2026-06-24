package org.be.manager.inventory.service.interfaces.warehouse;

import org.be.manager.inventory.dto.request.warehouse.CreateWarehouseRequest;
import org.be.manager.inventory.dto.request.warehouse.UpdateWarehouseRequest;
import org.be.manager.inventory.dto.response.warehouse.WarehouseDetailDto;
import org.be.manager.inventory.dto.response.warehouse.WarehouseSummaryDto;
import org.be.manager.inventory.dto.response.warehouse.WarehouseTableDto;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.shared.dto.response.PageListResponse;

import java.util.List;
import java.util.UUID;

public interface IWarehouseDomainService {

    PageListResponse<WarehouseTableDto> listAll(
            String name,
            Integer page,
            Integer pageSize,
            String sortField,
            String sortDirection);

    WarehouseDetailDto getById(UUID id);

    List<WarehouseSummaryDto> getWarehouseSummaries();

    CreateUpdateResponse create(CreateWarehouseRequest request);

    CreateUpdateResponse update(UUID id, UpdateWarehouseRequest request);
}
