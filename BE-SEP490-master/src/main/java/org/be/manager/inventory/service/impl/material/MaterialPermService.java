package org.be.manager.inventory.service.impl.material;

import lombok.RequiredArgsConstructor;
import org.be.manager.inventory.dto.response.material.MaterialDetailPerms;
import org.be.manager.inventory.dto.response.material.MaterialTablePerms;
import org.be.manager.inventory.service.interfaces.material.IMaterialPermService;
import org.springframework.stereotype.Service;

import java.util.UUID;

// UNUSED — This feature is not in use
@Service
@RequiredArgsConstructor
public class MaterialPermService implements IMaterialPermService {

    @Override
    public void checkGetAll() {
    }

    @Override
    public void checkGetById(UUID id) {
    }

    @Override
    public MaterialTablePerms buildMaterialTablePerms() {
        return new MaterialTablePerms(true);
    }

    @Override
    public MaterialDetailPerms buildMaterialDetailPerms(UUID id) {
        return new MaterialDetailPerms(true);
    }
}
