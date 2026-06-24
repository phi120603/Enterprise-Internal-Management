package org.be.manager.bod.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.be.manager.bod.dto.request.partner.CreatePartnerRequest;
import org.be.manager.bod.dto.request.partner.UpdatePartnerRequest;
import org.be.manager.bod.dto.response.partner.PartnerDetailResponse;
import org.be.manager.bod.dto.response.partner.PartnerTableDto;
import org.be.manager.bod.dto.response.partner.PartnerTablePerms;
import org.be.manager.bod.dto.response.partner.PartnerTableResponse;
import org.be.manager.bod.service.interfaces.partner.IPartnerService;
import org.be.manager.constant.ApiConstant;
import org.be.manager.constant.BaseResponse;
import org.be.manager.enums.PartyType;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.shared.dto.response.PageListResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping(ApiConstant.Partners.PARTNERS)
@RequiredArgsConstructor
public class PartnerController {

    private final IPartnerService partnerService;

    @GetMapping
    public ResponseEntity<BaseResponse<PartnerTableResponse>> getAll(
            @RequestParam(required = false) PartyType type,
            @RequestParam(required = false, defaultValue = "1") int page,
            @RequestParam(required = false, defaultValue = "1000") int pageSize
    ) {
        List<PartnerTableDto> source;
        if (type != null) {
            source = partnerService.getByType(type);
        } else {
            source = partnerService.getAll();
        }

        int from = Math.max(0, (page - 1) * pageSize);
        int to = Math.min(from + pageSize, source.size());
        List<PartnerTableDto> slice = source.subList(from, to);

        return ResponseEntity.ok(
                BaseResponse.success(new PartnerTableResponse(
                        new PageListResponse<>(slice, source.size()),
                        new PartnerTablePerms(true, true, true)
                ))
        );
    }


    @GetMapping(ApiConstant.Partners.PARTNER_BY_ID)
    public ResponseEntity<BaseResponse<PartnerDetailResponse>> getById(@PathVariable UUID id) {
        return ResponseEntity.ok(
                BaseResponse.success(partnerService.getById(id))
        );
    }


    @PostMapping
        public ResponseEntity<BaseResponse<CreateUpdateResponse>> create(
            @Valid @RequestBody CreatePartnerRequest request
    ) {
                return ResponseEntity.status(HttpStatus.CREATED).body(BaseResponse.success(partnerService.create(request)));
    }


    @PutMapping(ApiConstant.Partners.PARTNER_BY_ID)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> update(
            @PathVariable UUID id,
            @Valid @RequestBody UpdatePartnerRequest request
    ) {
        return ResponseEntity.ok(
                BaseResponse.success(partnerService.update(id, request))
        );
    }

}