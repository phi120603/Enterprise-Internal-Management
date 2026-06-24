package org.be.manager.imagesCloudinary.service.interfaces;

import org.be.manager.enums.ObjectType;
import org.springframework.web.multipart.MultipartFile;

public interface IImageService {
    String uploadAndMap(MultipartFile file, String objectId, ObjectType objectType);

    String getImageUrl(String objectId, ObjectType objectType);

    String updateImage(MultipartFile newFile, String objectId, ObjectType objectType);
}
