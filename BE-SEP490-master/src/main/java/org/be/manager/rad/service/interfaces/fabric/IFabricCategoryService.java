package org.be.manager.rad.service.interfaces.fabric;

import org.be.manager.rad.dto.request.fabric.CreateFabricCategoryRequest;
import org.be.manager.rad.dto.request.fabric.UpdateFabricCategoryRequest;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.rad.dto.response.fabric.FabricCategoryTableResponse;
import org.be.manager.rad.dto.response.fabric.FabricCategoryDetailResponse;
import org.be.manager.rad.dto.response.fabric.FabricUpdateContextResponse;

import java.util.UUID;

public interface IFabricCategoryService {
    FabricCategoryTableResponse getAllFabricCategory();

    FabricCategoryDetailResponse viewDetailFabricCategory(UUID id);

    CreateUpdateResponse createFabric(CreateFabricCategoryRequest request);

    CreateUpdateResponse updateFabricCategory(UUID id, UpdateFabricCategoryRequest request);

    Void getFabricCreateContext();

    FabricUpdateContextResponse getFabricUpdateContext(UUID id);
}
