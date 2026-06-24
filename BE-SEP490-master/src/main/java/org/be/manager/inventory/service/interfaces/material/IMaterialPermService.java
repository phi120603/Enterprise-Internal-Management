package org.be.manager.inventory.service.interfaces.material;

import org.be.manager.inventory.dto.response.material.MaterialDetailPerms;
import org.be.manager.inventory.dto.response.material.MaterialTablePerms;

import java.util.UUID;

// UNUSED — This feature is not in use
public interface IMaterialPermService {

    void checkGetAll();

    void checkGetById(UUID id);

    MaterialTablePerms buildMaterialTablePerms();

    MaterialDetailPerms buildMaterialDetailPerms(UUID id);
}
