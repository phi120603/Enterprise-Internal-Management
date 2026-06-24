package org.be.manager.imagesCloudinary.service;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import io.jsonwebtoken.io.IOException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.Map;

@Service

public class CloudinaryService {
    @Autowired
    private Cloudinary cloudinary;
    // upload anh
    @SuppressWarnings("unchecked")
    public String uploadImage(MultipartFile file, String folder) {
        try {
            Map<String, Object> uploadResult = cloudinary.uploader().upload(
                    file.getBytes(),
                    ObjectUtils.asMap(
                            "folder", folder,
                            "resource_type", "image",
                            "user_filename", true,
                            "unique_filename", true
                    )
            );
            return (String) uploadResult.get("secure_url");
        } catch (RuntimeException ex) {
            ex.printStackTrace();
            throw  new RuntimeException(ex);
        } catch (java.io.IOException e) {
            e.printStackTrace();
            throw new RuntimeException("upload anh that bau",e);
        }

    }
    public void deleteImage(String publicId) {
        try {
            cloudinary.uploader().destroy(publicId, ObjectUtils.emptyMap());
        } catch (IOException e) {
            throw new RuntimeException("Xóa ảnh thất bại: " + e.getMessage());
        } catch (java.io.IOException e) {
            throw new RuntimeException(e);
        }
    }
    public String extractPublicId(String url) {
        if (url == null) return null;
        String[] parts = url.split("/upload/");
        if (parts.length < 2) return null;
        String path = parts[1].replaceAll("v\\d+/", ""); // bỏ version
        int dotIndex = path.lastIndexOf(".");
        return dotIndex > 0 ? path.substring(0, dotIndex) : path;
    }
}
