package org.be.manager.rad.service.impl.fabric;

import lombok.RequiredArgsConstructor;
import org.be.manager.rad.dto.request.fabric.CreateFabricCategoryRequest;
import org.be.manager.rad.dto.request.fabric.UpdateFabricCategoryRequest;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.rad.dto.response.fabric.FabricCategoryTableResponse;
import org.be.manager.rad.dto.response.fabric.FabricCategoryDetailResponse;
import org.be.manager.rad.dto.response.fabric.FabricUpdateContextResponse;
import org.be.manager.rad.service.interfaces.fabric.IFabricCategoryDomainService;
import org.be.manager.rad.service.interfaces.fabric.IFabricCategoryPermService;
import org.be.manager.rad.service.interfaces.fabric.IFabricCategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class FabricCategoryService implements IFabricCategoryService {

    @Autowired
    private final IFabricCategoryDomainService fabricCategoryDomainService;

    @Autowired
    private final IFabricCategoryPermService fabricCategoryPermService;

    @Override
    public FabricCategoryTableResponse getAllFabricCategory() {
        fabricCategoryPermService.checkFabricListView();
        return new FabricCategoryTableResponse(
                fabricCategoryDomainService.getAllFabricCategory(),
                fabricCategoryPermService.buildFabricTablePerms()
        );
    }

    @Override
    public FabricCategoryDetailResponse viewDetailFabricCategory(UUID id) {
        fabricCategoryPermService.checkFabricDetailView(id);
        return new FabricCategoryDetailResponse(
                fabricCategoryDomainService.viewDetailFabricCategory(id),
                fabricCategoryPermService.buildFabricDetailPerms(id)
        );
    }

    @Override
    public CreateUpdateResponse createFabric(CreateFabricCategoryRequest request) {
        fabricCategoryPermService.checkFabricCreate();
        return fabricCategoryDomainService.createFabric(request);
    }

    @Override
    public CreateUpdateResponse updateFabricCategory(UUID id, UpdateFabricCategoryRequest request) {
        fabricCategoryPermService.checkFabricUpdate(id);
        return fabricCategoryDomainService.updateFabricCategory(id, request);
    }

    @Override
    public Void getFabricCreateContext() {
        fabricCategoryPermService.checkFabricCreate();
        return null;
    }

    @Override
    public FabricUpdateContextResponse getFabricUpdateContext(UUID id) {
        fabricCategoryPermService.checkFabricUpdate(id);
        return new FabricUpdateContextResponse(fabricCategoryDomainService.viewDetailFabricCategory(id));
    }
}
