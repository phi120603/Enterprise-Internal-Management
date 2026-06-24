package org.be.manager.rad.service.interfaces.fabric;

import org.be.manager.entity.FabricCategory;
import org.be.manager.rad.dto.request.fabric.CreateFabricCategoryRequest;
import org.be.manager.rad.dto.request.fabric.UpdateFabricCategoryRequest;
import org.be.manager.rad.dto.request.sketch.TechnicalSketchFabricRequest;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.rad.dto.response.fabric.FabricCategoryDetailDto;
import org.be.manager.rad.dto.response.fabric.FabricCategoryTableDto;

import java.util.List;
import java.util.UUID;

public interface IFabricCategoryDomainService {
    List<FabricCategoryTableDto> getAllFabricCategory();

    FabricCategoryDetailDto viewDetailFabricCategory(UUID id);

    CreateUpdateResponse createFabric(CreateFabricCategoryRequest request);

    CreateUpdateResponse updateFabricCategory(UUID id, UpdateFabricCategoryRequest request);

    FabricCategory resolveFabric(TechnicalSketchFabricRequest request);

    FabricCategoryTableDto toFabricCategoryTableDto(FabricCategory fabricCategory);

    FabricCategoryDetailDto toFabricCategoryDetailDto(FabricCategory fabricCategory);
}
