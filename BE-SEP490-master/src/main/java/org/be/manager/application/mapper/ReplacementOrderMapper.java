package org.be.manager.application.mapper;

import lombok.RequiredArgsConstructor;
import org.be.manager.application.dto.response.softgrn.SoftGrnItemDto;
import org.be.manager.application.dto.response.replacementorder.ReplacementOrderDetailDto;
import org.be.manager.application.dto.response.replacementorder.ReplacementOrderQcDto;
import org.be.manager.application.dto.response.replacementorder.ReplacementOrderRecordDto;
import org.be.manager.application.dto.response.replacementorder.ReplacementOrderSketchDto;
import org.be.manager.application.dto.response.replacementorder.ReplacementOrderSoftGrnDto;
import org.be.manager.application.dto.response.replacementorder.ReplacementOrderTableDto;
import org.be.manager.application.dto.response.replacementorder.ReplacementOrderVendorDto;
import org.be.manager.application.service.QcToReplacementSoftItemsMapper;
import org.be.manager.application.service.interfaces.application.IApplicationService;
import org.be.manager.entity.*;
import org.be.manager.entity.Record;
import org.be.manager.enums.ItemCategory;
import org.be.manager.shared.dto.response.UserResponse;
import org.be.manager.util.CommonUtil;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@RequiredArgsConstructor
public class ReplacementOrderMapper {

    private final QcToReplacementSoftItemsMapper qcToReplacementSoftItemsMapper;
    private final IApplicationService applicationService;

    public ReplacementOrderTableDto toTableResponse(ReplacementOrder ro) {
        Application app = ro.getApplication();
        if (app == null) {
            throw new IllegalStateException("ReplacementOrder " + ro.getId() + " has no application");
        }

        UserResponse createdBy = new UserResponse();
        Users creator = app.getUser();
        if (creator != null) {
            createdBy.setUserId(creator.getId());
            createdBy.setFullName(CommonUtil.nvl(creator.getFullName()));
        } else {
            createdBy.setUserId(null);
            createdBy.setFullName("");
        }

        QC qc = ro.getQc();
        ReplacementOrderQcDto qcPart = buildQcPart(qc);

        return new ReplacementOrderTableDto(
                ro.getId(),
                app.getTitle(),
                CommonUtil.toIsoString(app.getCreateAt()),
                createdBy,
                qcPart,
            applicationService.buildApplicationDto(app),
            null,
            hasSoftGrn(ro));
    }

            public ReplacementOrderDetailDto toDetailResponse(ReplacementOrder ro) {
            ReplacementOrderTableDto table = toTableResponse(ro);
        List<SoftGrnItemDto> items =
                qcToReplacementSoftItemsMapper.mapQcItems(ro.getQc(), ro.getApplication());
            return new ReplacementOrderDetailDto(
                table.getId(),
                table.getTitle(),
                table.getCreatedAt(),
                table.getCreatedBy(),
                table.getQc(),
                items,
                table.getApplication(),
                null);
    }

    private ReplacementOrderQcDto buildQcPart(QC qc) {
        ReplacementOrderQcDto qcPart = new ReplacementOrderQcDto();
        if (qc == null) {
            qcPart.setQcId(null);
            qcPart.setQcTitle("");
            qcPart.setSoftGrn(emptySoftGrn());
            return qcPart;
        }
        qcPart.setQcId(qc.getId());
        qcPart.setQcTitle(CommonUtil.nvl(qc.getQcName()));

        SoftGrn sg = qc.getSoftGrn();
        if (sg == null) {
            qcPart.setSoftGrn(emptySoftGrn());
            return qcPart;
        }

        ReplacementOrderSoftGrnDto sgPart = new ReplacementOrderSoftGrnDto();
        sgPart.setSoftGrnId(sg.getId());
        Application sgApp = sg.getApplication();
        sgPart.setSoftGrnTitle(sgApp != null ? CommonUtil.nvl(sgApp.getTitle()) : "");
        sgPart.setRecord(buildRecordPart(sg.getRecord()));
        qcPart.setSoftGrn(sgPart);
        return qcPart;
    }

    private boolean hasSoftGrn(ReplacementOrder replacementOrder) {
        return replacementOrder != null
                && replacementOrder.getQc() != null
                && replacementOrder.getQc().getSoftGrn() != null
                && replacementOrder.getQc().getSoftGrn().getReplacementOrder() != null;
    }

    private ReplacementOrderSoftGrnDto emptySoftGrn() {
        ReplacementOrderSoftGrnDto sgPart = new ReplacementOrderSoftGrnDto();
        sgPart.setSoftGrnId(null);
        sgPart.setSoftGrnTitle("");
        sgPart.setRecord(emptyRecord());
        return sgPart;
    }

    private ReplacementOrderRecordDto emptyRecord() {
        ReplacementOrderRecordDto r = new ReplacementOrderRecordDto();
        r.setRecordId(null);
        r.setRecordTitle("");
        r.setItemCategory(ItemCategory.MATERIAL.name());
        r.setSketch(new ReplacementOrderSketchDto(null, ""));
        r.setVendor(new ReplacementOrderVendorDto("", ""));
        return r;
    }

    private ReplacementOrderRecordDto buildRecordPart(Record record) {
        if (record == null) return emptyRecord();
        ReplacementOrderRecordDto r = new ReplacementOrderRecordDto();
        r.setRecordId(record.getId());
        Application recApp = record.getApplication();
        r.setRecordTitle(recApp != null ? CommonUtil.nvl(recApp.getTitle()) : "");
        r.setItemCategory(record.getRecordItemCategory() != null
            ? record.getRecordItemCategory().name()
            : ItemCategory.MATERIAL.name());

        TechnicalSketch sketch = record.getTechnicalSketch();
        if (sketch != null) {
            r.setSketch(new ReplacementOrderSketchDto(sketch.getId(), CommonUtil.nvl(sketch.getTechnicalSketchName())));
        } else {
            r.setSketch(new ReplacementOrderSketchDto(null, ""));
        }

        if (record.getSubcontractor() != null) {
            Subcontractor sc = record.getSubcontractor();
            r.setVendor(new ReplacementOrderVendorDto(sc.getId().toString(), CommonUtil.nvl(sc.getSubcontractorName())));
        } else if (record.getSupplier() != null) {
            Supplier sup = record.getSupplier();
            r.setVendor(new ReplacementOrderVendorDto(sup.getId().toString(), CommonUtil.nvl(sup.getSupplierName())));
        } else {
            r.setVendor(new ReplacementOrderVendorDto("", ""));
        }
        return r;
    }

}
