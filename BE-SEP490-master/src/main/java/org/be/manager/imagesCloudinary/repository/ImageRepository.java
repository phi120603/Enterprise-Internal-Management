package org.be.manager.imagesCloudinary.repository;

import org.be.manager.entity.Images;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface ImageRepository extends JpaRepository<Images, UUID> {
}
