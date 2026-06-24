package org.be.manager.inventory.service.interfaces.material;

import org.be.manager.inventory.dto.response.material.MaterialDetailDto;
import org.be.manager.inventory.dto.response.material.MaterialDto;

import java.util.List;
import java.util.UUID;

// UNUSED — This feature is not in use
public interface IMaterialDomainService {

    List<MaterialDto> getMaterials();

    MaterialDetailDto getMaterialById(UUID id);
}
