package org.be.manager.imagesCloudinary.repository;

import org.be.manager.entity.ImageMapping;
import org.be.manager.enums.ObjectType;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface ImageMappingRepository extends JpaRepository<ImageMapping, UUID> {
    // ly tat ca anh
    List<ImageMapping> findByImagesId(UUID imageId);

    List<ImageMapping> findByObjectIdAndObjectType(String objectId, ObjectType objectType);

    void deleteByObjectIdAndObjectType(String objectId, ObjectType objectType);
}
