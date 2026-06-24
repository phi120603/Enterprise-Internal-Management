package org.be.manager.imagesCloudinary.controller;

import org.be.manager.constant.ApiConstant;
import org.be.manager.imagesCloudinary.service.interfaces.IImageService;
import org.be.manager.enums.ObjectType;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

@RestController
@RequestMapping(ApiConstant.Images.IMAGES)
public class ImageController {
    private final IImageService imageService;

    public ImageController(IImageService imageService) {
        this.imageService = imageService;
    }

    @PostMapping(ApiConstant.Images.UPLOAD)
    public String uploadImage(
            @RequestParam("file") MultipartFile file,
            @RequestParam("objectId") String objectId,
            @RequestParam("objectType")ObjectType objectType
            ) throws IOException {

        return imageService.updateImage(file, objectId, objectType);
    }
}
