package org.be.manager.inventory.service.interfaces.material;

import org.be.manager.inventory.dto.response.material.MaterialDetailResponse;
import org.be.manager.inventory.dto.response.material.MaterialTableResponse;

import java.util.UUID;

// UNUSED — This feature is not in use
public interface IMaterialService {

    MaterialTableResponse getMaterials();

    MaterialDetailResponse getMaterialById(UUID id);
}
