package org.be.manager.rad.service.impl.fabric;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.be.manager.entity.FabricCategory;
import org.be.manager.entity.TechnicalSketch;
import org.be.manager.entity.TechnicalSketchFabric;
import org.be.manager.rad.dto.request.fabric.CreateFabricCategoryRequest;
import org.be.manager.rad.dto.request.fabric.UpdateFabricCategoryRequest;
import org.be.manager.rad.dto.request.sketch.TechnicalSketchFabricRequest;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.rad.dto.response.fabric.FabricCategoryDetailDto;
import org.be.manager.rad.dto.response.fabric.FabricCategoryTableDto;
import org.be.manager.rad.dto.response.fabric.FabricCategorySketchResponse;
import org.be.manager.rad.repository.FabricCategoryRepository;
import org.be.manager.exception.AppException;
import org.be.manager.rad.exception.RdErrorCode;
import org.be.manager.rad.service.interfaces.fabric.IFabricCategoryDomainService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class FabricCategoryDomainService implements IFabricCategoryDomainService {

    @Autowired
    private final FabricCategoryRepository fabricCategoryRepository;

    @Override
    @Transactional
    public List<FabricCategoryTableDto> getAllFabricCategory() {
        List<FabricCategory> fabricCategories = fabricCategoryRepository.findAllFull();
        return fabricCategories.stream()
                .map(this::toFabricCategoryTableDto)
                .toList();
    }

    @Override
    @Transactional
    public FabricCategoryDetailDto viewDetailFabricCategory(UUID categoryId) {
        FabricCategory fabricCategory = fabricCategoryRepository.getFabricDetail(categoryId)
                .orElseThrow(() -> new AppException(RdErrorCode.FABRIC_NOT_FOUND, "Fabric không tồn tại"));

        return toFabricCategoryDetailDto(fabricCategory);
    }

    @Override
    @Transactional
    public CreateUpdateResponse createFabric(CreateFabricCategoryRequest request) {
        if (fabricCategoryRepository.existsByFabricCategoryName(request.getFabricCategoryName())) {
            throw new AppException(RdErrorCode.FABRIC_ALREADY_EXISTS, "Fabric đã tồn tại");
        }

        FabricCategory fabric = new FabricCategory();
        fabric.setFabricCategoryName(request.getFabricCategoryName());
        fabric.setFabricCategoryCode(request.getFabricCategoryCode());
        fabric.setMaterial(request.getMaterial());
        fabric.setNote(request.getNote());

        FabricCategory savedFabricCategory = fabricCategoryRepository.save(fabric);
        return new CreateUpdateResponse(savedFabricCategory.getId());
    }

    @Override
    @Transactional
    public CreateUpdateResponse updateFabricCategory(UUID id, UpdateFabricCategoryRequest fabricCategoryRequest) {
        FabricCategory fabricCategory = fabricCategoryRepository.findById(id)
                .orElseThrow(() -> new AppException(RdErrorCode.FABRIC_NOT_FOUND, "Fabric không tồn tại"));

        fabricCategory.setFabricCategoryName(fabricCategoryRequest.getFabricCategoryName());
        fabricCategory.setFabricCategoryCode(fabricCategoryRequest.getFabricCategoryCode());
        fabricCategory.setNote(fabricCategoryRequest.getNote());
        fabricCategory.setMaterial(fabricCategoryRequest.getMaterial());
        return new CreateUpdateResponse(fabricCategory.getId());
    }

    @Override
    @Transactional
    public FabricCategory resolveFabric(TechnicalSketchFabricRequest fabricRequest) {
        if (fabricRequest.getFabricCategoryId() != null) {
            return fabricCategoryRepository.findById(fabricRequest.getFabricCategoryId())
                    .orElseThrow(() -> new AppException(RdErrorCode.FABRIC_NOT_FOUND, "Fabric không tồn tại"));
        }

        if (fabricRequest.getFabricCategoryName() == null) {
            throw new AppException(RdErrorCode.FABRIC_RESOLVE_NO_SELECTION, "Phải chọn hoặc tạo FabricCategory");
        }

        Optional<FabricCategory> existing = fabricCategoryRepository.findByFabricCategoryNameAndMaterial(
                fabricRequest.getFabricCategoryName(),
                fabricRequest.getMaterial()
        );

        if (existing.isPresent()) {
            return existing.get();
        }

        FabricCategory newFabric = new FabricCategory();
        newFabric.setFabricCategoryName(fabricRequest.getFabricCategoryName());
        newFabric.setFabricCategoryCode(fabricRequest.getFabricCategoryCode());
        newFabric.setMaterial(fabricRequest.getMaterial());
        newFabric.setNote(fabricRequest.getNote());

        return fabricCategoryRepository.save(newFabric);
    }

    @Override
    public FabricCategoryTableDto toFabricCategoryTableDto(FabricCategory fabricCategory) {
        FabricCategoryTableDto response = new FabricCategoryTableDto();
        response.setId(fabricCategory.getId());
        response.setFabricCategoryName(fabricCategory.getFabricCategoryName());
        response.setFabricCategoryCode(fabricCategory.getFabricCategoryCode());
        response.setNote(fabricCategory.getNote());
        response.setMaterial(fabricCategory.getMaterial());

        if (fabricCategory.getTechnicalSketchFabrics() != null) {
            response.setTechnicalSketchFabrics(fabricCategory.getTechnicalSketchFabrics().stream()
                    .filter(tsf -> tsf.getTechnicalSketch() != null)
                    .map(this::toTechnicalSketchFabricResponse)
                    .toList());
        }

        return response;
    }

    @Override
    public FabricCategoryDetailDto toFabricCategoryDetailDto(FabricCategory fabricCategory) {
        FabricCategoryDetailDto response = new FabricCategoryDetailDto();
        response.setId(fabricCategory.getId());
        response.setFabricCategoryName(fabricCategory.getFabricCategoryName());
        response.setFabricCategoryCode(fabricCategory.getFabricCategoryCode());
        response.setNote(fabricCategory.getNote());
        response.setMaterial(fabricCategory.getMaterial());

        if (fabricCategory.getTechnicalSketchFabrics() != null) {
            response.setTechnicalSketchFabrics(fabricCategory.getTechnicalSketchFabrics().stream()
                    .filter(tsf -> tsf.getTechnicalSketch() != null)
                    .map(this::toTechnicalSketchFabricResponse)
                    .toList());
        }

        return response;
    }

    private FabricCategorySketchResponse toTechnicalSketchFabricResponse(TechnicalSketchFabric technicalSketchFabric) {
        FabricCategorySketchResponse response = new FabricCategorySketchResponse();

        response.setQuantity(technicalSketchFabric.getQuantity());
        response.setUnit(technicalSketchFabric.getUnit());
        response.setNote(technicalSketchFabric.getNote());
        response.setQualify(technicalSketchFabric.getQualify());

        TechnicalSketch technicalSketch = technicalSketchFabric.getTechnicalSketch();
        if (technicalSketch != null) {
            response.setTechnicalSketchId(technicalSketch.getId());
            response.setTechnicalSketchName(technicalSketch.getTechnicalSketchName());
            response.setTechnicalSketchType(technicalSketch.getTechnicalSketchType());
        }

        return response;
    }
}
