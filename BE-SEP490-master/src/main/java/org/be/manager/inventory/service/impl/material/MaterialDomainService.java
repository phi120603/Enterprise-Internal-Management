package org.be.manager.inventory.service.impl.material;

import lombok.RequiredArgsConstructor;
import org.be.manager.inventory.dto.response.material.MaterialDetailDto;
import org.be.manager.inventory.dto.response.material.MaterialDto;
import org.be.manager.inventory.repository.WarehouseRepository;
import org.be.manager.inventory.service.interfaces.material.IMaterialDomainService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

// UNUSED — This feature is not in use
@Service
@RequiredArgsConstructor
public class MaterialDomainService implements IMaterialDomainService {

    @Autowired
    private WarehouseRepository warehouseRepository;

    @Override
    public List<MaterialDto> getMaterials() {
        return warehouseRepository.getAllMaterial();
    }

    @Override
    public MaterialDetailDto getMaterialById(UUID id) {
        if (id == null) {
            throw new IllegalArgumentException("Id không được null");
        }

        MaterialDetailDto result = warehouseRepository.getMaterialById(id);

        if (result == null) {
            throw new RuntimeException("Không tìm thấy nguyên liệu với id = " + id);
        }

        return result;
    }
}
