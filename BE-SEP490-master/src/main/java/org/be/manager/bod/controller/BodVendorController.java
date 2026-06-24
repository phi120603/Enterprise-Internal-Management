package org.be.manager.bod.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.be.manager.bod.dto.request.vendor.CreateVendorRequest;
import org.be.manager.bod.dto.request.vendor.UpdateVendorRequest;
import org.be.manager.bod.dto.response.vendor.UpdateVendorResponse;
import org.be.manager.bod.dto.response.vendor.VendorDetailResponse;
import org.be.manager.bod.dto.response.vendor.VendorTableResponse;
import org.be.manager.bod.dto.response.vendor.VendorUpdateContextResponse;
import org.be.manager.bod.service.interfaces.vendor.IVendorService;
import org.be.manager.constant.ApiConstant;
import org.be.manager.constant.BaseResponse;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

/**
 * API {@code /api/auth/bod/...} dùng bởi FE (vendor list/detail/create/update).
 */
@RestController
@RequestMapping(ApiConstant.Bod.VENDORS)
@RequiredArgsConstructor
public class BodVendorController {

    private final IVendorService vendorService;

    @GetMapping
    public ResponseEntity<BaseResponse<VendorTableResponse>> listVendors(
            @RequestParam(required = false) String type,
            @RequestParam(required = false) String name,
            @RequestParam(required = false, defaultValue = "1") int page,
            @RequestParam(required = false, defaultValue = "1000") int pageSize
    ) {
        return ResponseEntity.ok(BaseResponse.success(vendorService.listVendors(type, name, page, pageSize)));
    }

    @GetMapping(ApiConstant.Bod.VENDOR_BY_ID)
    public ResponseEntity<BaseResponse<VendorDetailResponse>> getById(@PathVariable UUID id) {
        return ResponseEntity.ok(BaseResponse.success(vendorService.getVendorDetail(id)));
    }

    @GetMapping(ApiConstant.Bod.CREATE_VENDOR)
    public ResponseEntity<BaseResponse<Void>> getVendorCreateContext() {
        return ResponseEntity.ok(BaseResponse.success(vendorService.getVendorCreateContext()));
    }

    @PostMapping(ApiConstant.Bod.CREATE_VENDOR)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> create(
            @Valid @RequestBody CreateVendorRequest body
    ) {
        return ResponseEntity.status(HttpStatus.CREATED).body(BaseResponse.success(vendorService.create(body)));
    }

    @GetMapping(ApiConstant.Bod.VENDOR_UPDATE_BY_ID)
    public ResponseEntity<BaseResponse<VendorUpdateContextResponse>> getVendorUpdateContext(@PathVariable UUID id) {
        return ResponseEntity.ok(BaseResponse.success(vendorService.getVendorUpdateContext(id)));
    }

    @PutMapping(ApiConstant.Bod.VENDOR_UPDATE_BY_ID)
    public ResponseEntity<BaseResponse<UpdateVendorResponse>> update(
            @PathVariable UUID id,
            @Valid @RequestBody UpdateVendorRequest body
    ) {
        return ResponseEntity.ok(BaseResponse.success(vendorService.update(id, body)));
    }
}
