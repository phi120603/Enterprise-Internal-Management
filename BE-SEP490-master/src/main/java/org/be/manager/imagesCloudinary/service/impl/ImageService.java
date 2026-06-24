package org.be.manager.imagesCloudinary.service.impl;


import lombok.RequiredArgsConstructor;
import org.be.manager.imagesCloudinary.repository.ImageMappingRepository;
import org.be.manager.imagesCloudinary.repository.ImageRepository;
import org.be.manager.imagesCloudinary.service.CloudinaryService;
import org.be.manager.entity.ImageMapping;
import org.be.manager.entity.Images;
import org.be.manager.enums.ImageStatus;
import org.be.manager.enums.ObjectType;


import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

@Service
@RequiredArgsConstructor
@Transactional
public class ImageService implements org.be.manager.imagesCloudinary.service.interfaces.IImageService {

    private final CloudinaryService cloudinaryService;
    private final ImageRepository imageRepository;
    private final ImageMappingRepository imageMappingRepository;


    public String uploadAndMap(MultipartFile file,
                               String objectId,
                               ObjectType objectType) {
        if (file == null || file.isEmpty()) return null;

        // 1. Upload lên Cloudinary
        String folder = objectType.name().toLowerCase() + "s"; // "items", "users"...
        String url = cloudinaryService.uploadImage(file, folder);

        // 2. Lưu vào table images
        Images image = Images.builder()
                .fileName(file.getOriginalFilename())
                .filePath(url)
                .imageStatus(ImageStatus.ACTIVE)
//                .createAt(LocalDate.now())
                .build();
        Images savedImage = imageRepository.save(image);

        // 3. Lưu image_mapping
        ImageMapping mapping = ImageMapping.builder()
                .objectId(objectId)
                .objectType(objectType)
                .images(savedImage)
                .filePath(url)
//                .createAt(LocalDateTime.now())
                .build();
        imageMappingRepository.save(mapping);

        return url;
    }


    @Transactional(readOnly = true)
    public String getImageUrl(String objectId, ObjectType objectType) {
        return imageMappingRepository
                .findByObjectIdAndObjectType(objectId, objectType)
                .stream()
                .findFirst()
                .map(m -> m.getImages().getFilePath())
                .orElse(null);
    }


    public String updateImage(MultipartFile newFile,
                              String objectId,
                              ObjectType objectType) {
        if (newFile == null || newFile.isEmpty()) return null;

        // Xóa ảnh cũ trên Cloudinary
        imageMappingRepository
                .findByObjectIdAndObjectType(objectId, objectType)
                .forEach(m -> {
                    String publicId = cloudinaryService.extractPublicId(m.getFilePath());
                    if (publicId != null) cloudinaryService.deleteImage(publicId);
                });

        // Xóa mapping cũ
        imageMappingRepository.deleteByObjectIdAndObjectType(objectId, objectType);

        // Upload mới
        return uploadAndMap(newFile, objectId, objectType);
    }


}
