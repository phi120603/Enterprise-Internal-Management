package org.be.manager.application.mapper;

import lombok.RequiredArgsConstructor;
import org.be.manager.application.dto.response.softgrn.SoftGrnItemDto;
import org.be.manager.shared.dto.response.UserResponse;
import org.be.manager.application.dto.response.application.ApplicationDto;
import org.be.manager.application.dto.response.qc.QcDetailDto;
import org.be.manager.application.dto.response.qc.QcHardGrnDto;
import org.be.manager.application.dto.response.qc.QcRecordDto;
import org.be.manager.application.dto.response.qc.QcReplacementOrderDto;
import org.be.manager.application.dto.response.qc.QcSketchDto;
import org.be.manager.application.dto.response.qc.QcSoftGrnDto;
import org.be.manager.application.dto.response.qc.QcTableDto;
import org.be.manager.application.dto.response.qc.QcVendorDto;
import org.be.manager.application.service.QcToReplacementSoftItemsMapper;
import org.be.manager.application.service.interfaces.application.IApplicationService;
import org.be.manager.entity.*;
import org.be.manager.entity.Record;
import org.be.manager.enums.ItemCategory;
import org.be.manager.util.CommonUtil;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Locale;
import java.util.stream.Collectors;

@Component
@RequiredArgsConstructor
public class QcMapper {

    private final QcToReplacementSoftItemsMapper qcToReplacementSoftItemsMapper;
    private final IApplicationService applicationService;

    public QcTableDto toListRow(QC qc) {
        Application app = qc.getApplication();
        String title = "";
        String createdAt = CommonUtil.toIsoString(null);
        UserResponse createdBy = new UserResponse(null, "");

        if (app != null) {
            title = CommonUtil.nvl(app.getTitle());
            createdAt = CommonUtil.toIsoString(app.getCreateAt());
            Users u = app.getUser();
            if (u != null) {
                createdBy = new UserResponse(u.getId(), CommonUtil.nvl(u.getFullName()));
            }
        }

        ApplicationDto appDto = app != null ? applicationService.buildApplicationDto(app) : emptyApplication();

        return new QcTableDto(
                qc.getId(),
                title,
                createdAt,
                createdBy,
                appDto,
                buildSoftGrnBlock(qc),
                buildReplacementRef(qc),
                buildHardGrnRef(qc));
    }

    public QcDetailDto toDetailResponse(QC qc) {
        QcTableDto row = toListRow(qc);
        List<SoftGrnItemDto> items =
                qcToReplacementSoftItemsMapper.mapQcItems(qc, qc.getApplication());
        return new QcDetailDto(
                row.getId(),
                row.getTitle(),
                row.getCreatedAt(),
                row.getCreatedBy(),
                row.getApplication(),
                row.getSoftGrn(),
                row.getReplacementOrder(),
                row.getHardGrn(),
                items);
    }

    private QcSoftGrnDto buildSoftGrnBlock(QC qc) {
        SoftGrn sg = qc.getSoftGrn();
        if (sg == null) {
            return new QcSoftGrnDto("", "", emptyRecordBlock());
        }
        Application sgApp = sg.getApplication();
        String sgTitle = sgApp != null ? CommonUtil.nvl(sgApp.getTitle()) : "";
        return new QcSoftGrnDto(
                sg.getId().toString(),
                sgTitle,
                buildRecordBlock(sg.getRecord()));
    }

    private QcRecordDto emptyRecordBlock() {
        return new QcRecordDto(
                "",
                "",
                ItemCategory.MATERIAL.name(),
                new QcSketchDto("", ""),
                new QcVendorDto("", ""));
    }

    private QcRecordDto buildRecordBlock(Record record) {
        if (record == null) return emptyRecordBlock();
        Application recApp = record.getApplication();
        String recTitle = recApp != null ? CommonUtil.nvl(recApp.getTitle()) : "";
        String itemCat = record.getRecordItemCategory() != null
            ? record.getRecordItemCategory().name()
            : ItemCategory.MATERIAL.name();
        
        TechnicalSketch sketch = record.getTechnicalSketch();
        QcSketchDto sk = (sketch != null)
                ? new QcSketchDto(sketch.getId().toString(), CommonUtil.nvl(sketch.getTechnicalSketchName()))
                : new QcSketchDto("", "");

        QcVendorDto vb;
        if (record.getSubcontractor() != null) {
            Subcontractor sc = record.getSubcontractor();
            vb = new QcVendorDto(sc.getId().toString(), CommonUtil.nvl(sc.getSubcontractorName()));
        } else if (record.getSupplier() != null) {
            Supplier sup = record.getSupplier();
            vb = new QcVendorDto(sup.getId().toString(), CommonUtil.nvl(sup.getSupplierName()));
        } else {
            vb = new QcVendorDto("", "");
        }

        return new QcRecordDto(
                record.getId().toString(),
                recTitle,
                itemCat,
                sk,
                vb);
    }

    private QcReplacementOrderDto buildReplacementRef(QC qc) {
        ReplacementOrder ro = qc.getReplacementOrder();
        if (ro == null || ro.getApplication() == null) {
            return new QcReplacementOrderDto("", "");
        }
        return new QcReplacementOrderDto(ro.getId().toString(), CommonUtil.nvl(ro.getApplication().getTitle()));
    }

    private QcHardGrnDto buildHardGrnRef(QC qc) {
        HardGrn hg = qc.getHardGrn();
        if (hg == null || hg.getApplication() == null) {
            return new QcHardGrnDto("", "");
        }
        return new QcHardGrnDto(hg.getId().toString(), CommonUtil.nvl(hg.getApplication().getTitle()));
    }

    private ApplicationDto emptyApplication() {
        ApplicationDto res = new ApplicationDto();
        res.setApproval(List.of());
        return res;
    }

        public List<QcTableDto> applySortAndPagination(
                List<QcTableDto> rows, String sortField, String sortDirection, Integer page, Integer pageSize) {
        
        boolean desc = sortDirection != null && sortDirection.equalsIgnoreCase("desc");
        String field = (sortField != null && !sortField.isBlank()) ? sortField.trim().toLowerCase(Locale.ROOT) : "title";

        Comparator<QcTableDto> cmp;
        switch (field) {
            case "createdat":
            case "created_at":
                cmp = Comparator.comparing(QcTableDto::getCreatedAt, Comparator.nullsLast(Comparator.naturalOrder()));
                break;
            default:
                cmp = Comparator.comparing(QcTableDto::getTitle, Comparator.nullsLast(String.CASE_INSENSITIVE_ORDER));
                break;
        }

        if (desc) cmp = cmp.reversed();
        
        List<QcTableDto> sorted = rows.stream().sorted(cmp).collect(Collectors.toList());

        if (page == null || pageSize == null || page < 1 || pageSize < 1) return sorted;
        
        int from = (page - 1) * pageSize;
        if (from >= sorted.size()) return List.of();
        int to = Math.min(from + pageSize, sorted.size());
        return new ArrayList<>(sorted.subList(from, to));
    }
}
