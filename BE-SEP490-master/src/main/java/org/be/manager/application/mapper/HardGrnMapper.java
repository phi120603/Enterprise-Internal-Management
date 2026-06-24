package org.be.manager.application.mapper;

import lombok.RequiredArgsConstructor;
import org.be.manager.application.dto.response.hardgrn.HardGrnDetailDto;
import org.be.manager.application.dto.response.hardgrn.HardGrnOutboundNoteDto;
import org.be.manager.application.dto.response.hardgrn.HardGrnQcDto;
import org.be.manager.application.dto.response.hardgrn.HardGrnRecordDto;
import org.be.manager.application.dto.response.hardgrn.HardGrnSketchDto;
import org.be.manager.application.dto.response.hardgrn.HardGrnSoftItemDto;
import org.be.manager.application.dto.response.hardgrn.HardGrnSoftGrnDto;
import org.be.manager.shared.dto.response.UserResponse;
import org.be.manager.application.dto.response.hardgrn.HardGrnTableDto;
import org.be.manager.application.dto.response.hardgrn.HardGrnVendorDto;
import org.be.manager.application.service.QcToReplacementSoftItemsMapper;
import org.be.manager.application.service.interfaces.application.IApplicationService;
import org.be.manager.entity.*;
import org.be.manager.entity.Record;
import org.be.manager.enums.ItemCategory;
import org.be.manager.util.CommonUtil;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

@Component
@RequiredArgsConstructor
public class HardGrnMapper {

    private final QcToReplacementSoftItemsMapper qcToReplacementSoftItemsMapper;
    private final IApplicationService applicationService;

    public HardGrnTableDto toTableResponse(HardGrn hg) {
        Application app = hg.getApplication();
        if (app == null) {
            throw new IllegalStateException("HardGrn " + hg.getId() + " has no application");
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

        QC qc = hg.getQc();
        HardGrnQcDto qcPart = buildQcPart(qc);

        List<OutboundNote> outboundNotes = hg.getOutboundNotes();
        List<HardGrnOutboundNoteDto> outboundNoteResponses = new ArrayList<>();

        if (outboundNotes != null) {
            for (OutboundNote outboundNote : outboundNotes) {
                if (outboundNote == null || outboundNote.getApplication() == null) continue;
                Application onApp = outboundNote.getApplication();
                
                HardGrnOutboundNoteDto onRes = new HardGrnOutboundNoteDto();
                onRes.setOutboundNoteId(outboundNote.getId());
                onRes.setOutboundNoteTitle(onApp.getTitle());
                onRes.setApplicationStatus(onApp.getApplicationStatus());
                onRes.setCreatedAt(CommonUtil.toIsoString(onApp.getCreateAt()));

                UserResponse onCreatedBy = new UserResponse();
                if (onApp.getUser() != null) {
                    onCreatedBy.setUserId(onApp.getUser().getId());
                    onCreatedBy.setFullName(CommonUtil.nvl(onApp.getUser().getFullName()));
                }
                onRes.setCreatedBy(onCreatedBy);
                outboundNoteResponses.add(onRes);
            }
        }

            boolean isOutboundNoteCreated = !outboundNoteResponses.isEmpty();

        return new HardGrnTableDto(
                hg.getId(),
                app.getTitle(),
                CommonUtil.toIsoString(app.getCreateAt()),
                createdBy,
                qcPart,
            applicationService.buildApplicationDto(app),
                outboundNoteResponses,
                isOutboundNoteCreated);
    }

    private HardGrnQcDto buildQcPart(QC qc) {
        HardGrnQcDto qcPart = new HardGrnQcDto();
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

        HardGrnSoftGrnDto sgPart = new HardGrnSoftGrnDto();
        sgPart.setSoftGrnId(sg.getId());
        Application sgApp = sg.getApplication();
        sgPart.setSoftGrnTitle(sgApp != null ? CommonUtil.nvl(sgApp.getTitle()) : "");
        sgPart.setRecord(buildRecordPart(sg.getRecord()));
        qcPart.setSoftGrn(sgPart);
        return qcPart;
    }

    private HardGrnSoftGrnDto emptySoftGrn() {
        HardGrnSoftGrnDto sgPart = new HardGrnSoftGrnDto();
        sgPart.setSoftGrnId(null);
        sgPart.setSoftGrnTitle("");
        sgPart.setRecord(emptyRecord());
        return sgPart;
    }

    private HardGrnRecordDto emptyRecord() {
        HardGrnRecordDto r = new HardGrnRecordDto();
        r.setRecordId(null);
        r.setRecordTitle("");
        r.setItemCategory(ItemCategory.MATERIAL.name());
        r.setSketch(new HardGrnSketchDto(null, ""));
        r.setVendor(new HardGrnVendorDto("", ""));
        return r;
    }

    private HardGrnRecordDto buildRecordPart(Record record) {
        if (record == null) return emptyRecord();
        HardGrnRecordDto r = new HardGrnRecordDto();
        r.setRecordId(record.getId());
        Application recApp = record.getApplication();
        r.setRecordTitle(recApp != null ? CommonUtil.nvl(recApp.getTitle()) : "");
        r.setItemCategory(record.getRecordItemCategory() != null
            ? record.getRecordItemCategory().name()
            : ItemCategory.MATERIAL.name());

        TechnicalSketch sketch = record.getTechnicalSketch();
        if (sketch != null) {
            r.setSketch(new HardGrnSketchDto(sketch.getId(), CommonUtil.nvl(sketch.getTechnicalSketchName())));
        } else {
            r.setSketch(new HardGrnSketchDto(null, ""));
        }

        if (record.getSubcontractor() != null) {
            Subcontractor sc = record.getSubcontractor();
            r.setVendor(new HardGrnVendorDto(sc.getId().toString(), CommonUtil.nvl(sc.getSubcontractorName())));
        } else if (record.getSupplier() != null) {
            Supplier sup = record.getSupplier();
            r.setVendor(new HardGrnVendorDto(sup.getId().toString(), CommonUtil.nvl(sup.getSupplierName())));
        } else {
            r.setVendor(new HardGrnVendorDto("", ""));
        }
        return r;
    }

    public HardGrnDetailDto mapToDetailResponse(HardGrn hg, HardGrnTableDto table) {
        List<HardGrnSoftItemDto> items =
            qcToReplacementSoftItemsMapper.mapQcItemsForHardGrn(hg.getQc(), hg.getApplication());
        return new HardGrnDetailDto(
                table.getId(),
                table.getTitle(),
                table.getCreatedAt(),
                table.getCreatedBy(),
                table.getQc(),
                items,
                table.getApplication(),
                table.getOutboundNotes());
    }
}
