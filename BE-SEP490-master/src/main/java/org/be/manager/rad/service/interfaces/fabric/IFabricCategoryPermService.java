package org.be.manager.rad.service.interfaces.fabric;

import org.be.manager.rad.dto.response.fabric.FabricCategoryDetailPerms;
import org.be.manager.rad.dto.response.fabric.FabricCategoryTablePerms;

import java.util.UUID;

public interface IFabricCategoryPermService {
    void checkFabricListView();

    FabricCategoryTablePerms buildFabricTablePerms();

    void checkFabricDetailView(UUID id);

    FabricCategoryDetailPerms buildFabricDetailPerms(UUID id);

    void checkFabricCreate();

    void checkFabricUpdate(UUID id);
}
