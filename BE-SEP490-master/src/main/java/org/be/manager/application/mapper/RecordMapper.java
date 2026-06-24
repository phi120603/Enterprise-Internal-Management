package org.be.manager.application.mapper;

import lombok.RequiredArgsConstructor;
import org.be.manager.shared.dto.response.UserResponse;
import org.be.manager.application.dto.response.record.RecordVendorResponse;
import org.be.manager.application.dto.response.record.RecordDetailDto;
import org.be.manager.application.dto.response.record.RecordTableDto;
import org.be.manager.application.service.interfaces.application.IApplicationService;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchSummaryDto;
import org.be.manager.rad.service.interfaces.sketch.ITechnicalSketchDomainService;
import org.be.manager.entity.Record;
import org.be.manager.entity.*;
import org.be.manager.enums.ItemCategory;
import org.be.manager.enums.ObjectType;
import org.be.manager.enums.RecordType;
import org.be.manager.imagesCloudinary.service.impl.ImageService;
import org.be.manager.util.CommonUtil;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class RecordMapper {

    private final ImageService imageService;
    private final IApplicationService applicationService;
    private final ITechnicalSketchDomainService technicalSketchDomainService;

    public RecordDetailDto mapToDetailResponse(Record record, double paymentAmount) {
        RecordTableDto table = toTableResponse(record);
        RecordDetailDto response = RecordDetailDto.from(table, paymentAmount);

        String imageUrl = imageService.getImageUrl(record.getId().toString(), ObjectType.RECORD);
        response.setImageUrl(imageUrl);

        return response;
    }

    public RecordTableDto toTableResponse(Record record) {
        Application app = record.getApplication();
        if (app == null) {
            throw new IllegalStateException("Record " + record.getId() + " has no application");
        }

        Users creator = app.getUser();
        UserResponse createdBy = new UserResponse();
        if (creator != null) {
            createdBy.setUserId(creator.getId());
            createdBy.setFullName(
                    creator.getFullName() != null && !creator.getFullName().isBlank()
                            ? creator.getFullName()
                            : creator.getUsername());
        } else {
            createdBy.setUserId(null);
            createdBy.setFullName("");
        }

        TechnicalSketchSummaryDto sketchSummary = technicalSketchDomainService.buildSketchSummary(record.getTechnicalSketch());

        return new RecordTableDto(
                record.getId(),
                app.getTitle(),
                CommonUtil.toIsoString(app.getCreateAt()),
                createdBy,
                record.getRecordType() != null ? record.getRecordType().name() : RecordType.CONTRACT.name(),
                record.getRecordItemCategory() != null
                    ? record.getRecordItemCategory().name()
                    : ItemCategory.MATERIAL.name(),
                buildVendor(record),
                sketchSummary,
                applicationService.buildApplicationDto(app),
                record.getSoftGrns() != null && !record.getSoftGrns().isEmpty()
        );
    }

    public RecordVendorResponse buildVendor(Record record) {
        Subcontractor sc = record.getSubcontractor();
        if (sc != null) {
            return new RecordVendorResponse(
                    sc.getId() != null ? sc.getId().toString() : "",
                    sc.getSubcontractorName() != null ? sc.getSubcontractorName() : "",
                    CommonUtil.nvl(sc.getSubcontractorAddress()),
                    CommonUtil.nvl(sc.getSubcontractorDescription()),
                    CommonUtil.nvl(sc.getSubcontractorNumberPhone()),
                    "SUBCONTRACTOR",
                    sc.getSubcontractorStatus() != null ? sc.getSubcontractorStatus().name() : "ACTIVE",
                    CommonUtil.toIsoString(sc.getCreateAt()));
        }
        Supplier sup = record.getSupplier();
        if (sup != null) {
            return new RecordVendorResponse(
                    sup.getId() != null ? sup.getId().toString() : "",
                    sup.getSupplierName() != null ? sup.getSupplierName() : "",
                    CommonUtil.nvl(sup.getSupplierAddress()),
                    CommonUtil.nvl(sup.getSupplierDescription()),
                    CommonUtil.nvl(sup.getSupplierNumberPhone()),
                    "SUPPLIER",
                    sup.getSupplierStatus() != null ? sup.getSupplierStatus().name() : "ACTIVE",
                    CommonUtil.toIsoString(sup.getCreateAt()));
        }
        return new RecordVendorResponse(
                "",
                "",
                "",
                "",
                "",
                "SUBCONTRACTOR",
                "ACTIVE",
                CommonUtil.toIsoString(null));
    }

}
