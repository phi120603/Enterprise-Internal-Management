package org.be.manager.inventory.service.impl.material;

import lombok.RequiredArgsConstructor;
import org.be.manager.inventory.dto.response.material.MaterialDetailDto;
import org.be.manager.inventory.dto.response.material.MaterialDto;
import org.be.manager.inventory.dto.response.material.MaterialDetailResponse;
import org.be.manager.inventory.dto.response.material.MaterialTableResponse;
import org.be.manager.inventory.service.interfaces.material.IMaterialDomainService;
import org.be.manager.inventory.service.interfaces.material.IMaterialPermService;
import org.be.manager.inventory.service.interfaces.material.IMaterialService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

// UNUSED — This feature is not in use
@Service
@RequiredArgsConstructor
public class MaterialService implements IMaterialService {

    private final IMaterialDomainService materialDomainService;
    private final IMaterialPermService materialPermService;

    @Override
    public MaterialTableResponse getMaterials() {
        materialPermService.checkGetAll();
        List<MaterialDto> materials = materialDomainService.getMaterials();
        return new MaterialTableResponse(materials, materialPermService.buildMaterialTablePerms());
    }

    @Override
    public MaterialDetailResponse getMaterialById(UUID id) {
        materialPermService.checkGetById(id);
        MaterialDetailDto material = materialDomainService.getMaterialById(id);
        return new MaterialDetailResponse(material, materialPermService.buildMaterialDetailPerms(id));
    }
}
