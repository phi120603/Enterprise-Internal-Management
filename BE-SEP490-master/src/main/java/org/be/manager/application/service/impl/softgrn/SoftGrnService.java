package org.be.manager.application.service.impl.softgrn;

import lombok.RequiredArgsConstructor;
import org.be.manager.application.dto.request.softgrn.CreateSoftGrnRequest;
import org.be.manager.application.dto.request.softgrn.UpdateSoftGrnRequest;
import org.be.manager.application.dto.response.application.ApprovalResponse;
import org.be.manager.application.dto.response.record.RecordDetailDto;
import org.be.manager.application.dto.response.record.RecordSummaryDto;
import org.be.manager.application.dto.response.replacementorder.ReplacementOrderDetailDto;
import org.be.manager.application.dto.response.replacementorder.ReplacementOrderSummaryDto;
import org.be.manager.application.dto.response.softgrn.SoftGrnCreateContextResponse;
import org.be.manager.application.dto.response.softgrn.SoftGrnDetailDto;
import org.be.manager.application.dto.response.softgrn.SoftGrnTableDto;
import org.be.manager.application.dto.response.softgrn.SoftGrnDetailResponse;
import org.be.manager.application.dto.response.softgrn.SoftGrnTableResponse;
import org.be.manager.application.dto.response.softgrn.SoftGrnUpdateContextResponse;
import org.be.manager.application.service.interfaces.record.IRecordDomainService;
import org.be.manager.application.service.interfaces.replacementorder.IReplacementOrderDomainService;
import org.be.manager.application.service.interfaces.softgrn.ISoftGrnDomainService;
import org.be.manager.application.service.interfaces.softgrn.ISoftGrnPermService;
import org.be.manager.application.service.interfaces.softgrn.ISoftGrnService;
import org.be.manager.enums.WarehouseType;
import org.be.manager.inventory.dto.response.item.ItemSelectionListsDto;
import org.be.manager.inventory.dto.response.warehouse.WarehouseSummaryDto;
import org.be.manager.inventory.service.interfaces.item.IItemDomainService;
import org.be.manager.inventory.service.interfaces.warehouse.IWarehouseDomainService;
import org.be.manager.enums.ApplicationStatus;
import org.be.manager.enums.ApprovedStatus;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchDetailResponse;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchSummaryDto;
import org.be.manager.rad.service.interfaces.sketch.ITechnicalSketchService;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.springframework.stereotype.Service;

import java.util.Comparator;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class SoftGrnService implements ISoftGrnService {

    private final ISoftGrnDomainService softGrnDomainService;
    private final ISoftGrnPermService softGrnPermService;
    private final IRecordDomainService recordDomainService;
    private final IReplacementOrderDomainService replacementOrderDomainService;
    private final IItemDomainService itemDomainService;
    private final IWarehouseDomainService warehouseDomainService;
    private final ITechnicalSketchService technicalSketchService;

    @Override
    public SoftGrnTableResponse listAll(String titleFilter) {
        softGrnPermService.checkListAll();
        List<SoftGrnTableDto> softGrns = softGrnDomainService.listAll(titleFilter);
        return new SoftGrnTableResponse(softGrns, softGrnPermService.buildSoftGrnTablePerms());
    }

    @Override
    public SoftGrnDetailResponse getById(UUID id) {
        softGrnPermService.checkGetById(id);
        return buildDetailResponse(id);
    }

    @Override
    public SoftGrnDetailResponse viewDetailSoftGrnByApplicationId(UUID id) {
        softGrnPermService.checkViewByApplicationId(id);
        SoftGrnDetailDto softGrn = softGrnDomainService.viewDetailSoftGrnByApplicationId(id);
        return buildSoftGrnDetailResponse(softGrn);
    }

    @Override
    public SoftGrnCreateContextResponse getSoftGrnCreateContext() {
        softGrnPermService.checkCreate();

        List<RecordSummaryDto> recordList = recordDomainService.getRecordSummariesForSoftGrnCreate();

        List<ReplacementOrderSummaryDto> replacementOrderList =
            replacementOrderDomainService.getReplacementOrderSummariesForSoftGrnCreate();

        ItemSelectionListsDto itemLists = itemDomainService.getSelectableItemLists();
        List<WarehouseSummaryDto> warehouseList = warehouseDomainService.getWarehouseSummaries();
        List<WarehouseSummaryDto> productWarehouseList = filterWarehouseByType(warehouseList, WarehouseType.PRODUCTION);
        List<WarehouseSummaryDto> materialWarehouseList = filterWarehouseByType(warehouseList, WarehouseType.MATERIAL);

        return new SoftGrnCreateContextResponse(
            recordList,
            replacementOrderList,
            productWarehouseList,
            materialWarehouseList,
            itemLists.getProductList(),
            itemLists.getMaterialList());
    }

    @Override
    public SoftGrnUpdateContextResponse getSoftGrnUpdateContext(UUID id) {
        softGrnPermService.checkUpdate(id);
        softGrnDomainService.checkUpdate(id);

        SoftGrnDetailDto softGrn = softGrnDomainService.getById(id);

        UUID replacementOrderId =
            softGrn.getReplacementOrder() != null
                ? softGrn.getReplacementOrder().getReplacementOrderId()
                : null;
        UUID recordId =
            softGrn.getRecord() != null
                ? softGrn.getRecord().getRecordId()
                : null;

        boolean isMadeFromReplacementOrder = replacementOrderId != null;
        boolean isMadeFromRecord = !isMadeFromReplacementOrder && recordId != null;

        RecordDetailDto record = null;
        ReplacementOrderDetailDto replacementOrder = null;
        TechnicalSketchDetailResponse sketch = null;

        if (isMadeFromReplacementOrder) {
            replacementOrder = replacementOrderDomainService.getById(replacementOrderId);
        } else if (isMadeFromRecord) {
            record = recordDomainService.getRecordById(recordId);
            TechnicalSketchSummaryDto recordSketch = record.getTechnicalSketch();
            if (recordSketch != null && recordSketch.getSketchId() != null) {
                sketch = technicalSketchService.buildDetailResponse(recordSketch.getSketchId());
            }
        }

            ItemSelectionListsDto itemLists = itemDomainService.getSelectableItemLists();
            List<WarehouseSummaryDto> warehouseList = warehouseDomainService.getWarehouseSummaries();
            List<WarehouseSummaryDto> productWarehouseList = filterWarehouseByType(warehouseList, WarehouseType.PRODUCTION);
            List<WarehouseSummaryDto> materialWarehouseList = filterWarehouseByType(warehouseList, WarehouseType.MATERIAL);

        return new SoftGrnUpdateContextResponse(
                softGrn,
                record,
                replacementOrder,
                sketch,
                productWarehouseList,
                materialWarehouseList,
                itemLists.getProductList(),
                itemLists.getMaterialList(),
                isMadeFromRecord,
                isMadeFromReplacementOrder);
    }

    private List<WarehouseSummaryDto> filterWarehouseByType(
            List<WarehouseSummaryDto> warehouseList, WarehouseType warehouseType) {
        if (warehouseList == null) {
            return List.of();
        }

        return warehouseList.stream()
                .filter(warehouse -> warehouse != null && warehouse.getWarehouseType() == warehouseType)
                .toList();
    }

    private SoftGrnDetailResponse buildSoftGrnDetailResponse(SoftGrnDetailDto softGrn) {
        int currentStep = resolveCurrentStep(softGrn);
        boolean needReview = currentStep > 0;
        TechnicalSketchDetailResponse sketch = resolveSketchDetail(softGrn);
        ApplicationStatus applicationStatus = softGrn.getApplication() != null
            ? softGrn.getApplication().getApplicationStatus()
            : null;
        return new SoftGrnDetailResponse(
                softGrn,
                currentStep,
                needReview,
                sketch,
            softGrnPermService.buildSoftGrnDetailPerms(currentStep, applicationStatus));
    }

    private TechnicalSketchDetailResponse resolveSketchDetail(SoftGrnDetailDto softGrn) {
        if (softGrn == null
                || softGrn.getRecord() == null
                || softGrn.getRecord().getSketch() == null
                || softGrn.getRecord().getSketch().getSketchId() == null) {
            return null;
        }
        return technicalSketchService.buildDetailResponse(softGrn.getRecord().getSketch().getSketchId());
    }

    private int resolveCurrentStep(SoftGrnDetailDto softGrn) {
        if (softGrn.getApplication() == null || softGrn.getApplication().getApproval() == null) {
            return 0;
        }

        return softGrn.getApplication().getApproval().stream()
                .filter(a -> a != null && a.getStepNo() != null)
                .filter(this::isUnfinishedApproval)
                .min(Comparator.comparing(ApprovalResponse::getStepNo))
                .map(ApprovalResponse::getStepNo)
                .orElse(0);
    }

    private boolean isUnfinishedApproval(ApprovalResponse approvalResponse) {
        return approvalResponse.getApprovalStatus() == ApprovedStatus.PENDING
                || approvalResponse.getApprovalStatus() == ApprovedStatus.IN_PROGRESS;
    }

    @Override
    public CreateUpdateResponse create(CreateSoftGrnRequest request) {
        softGrnPermService.checkCreate();
        return softGrnDomainService.create(request);
    }

    @Override
    public CreateUpdateResponse update(UUID id, UpdateSoftGrnRequest request) {
        softGrnPermService.checkUpdate(id);
        return softGrnDomainService.update(id, request);
    }

    @Override
    public CreateUpdateResponse approve(UUID id, String comment) {
        softGrnPermService.checkGetById(id);
        return softGrnDomainService.approve(id, comment);
    }

    @Override
    public CreateUpdateResponse reject(UUID id, String comment) {
        softGrnPermService.checkGetById(id);
        return softGrnDomainService.reject(id, comment);
    }

    @Override
    public SoftGrnDetailResponse buildDetailResponse(UUID id) {
        SoftGrnDetailDto softGrn = softGrnDomainService.getById(id);
        return buildSoftGrnDetailResponse(softGrn);
    }

    @Override
    public TechnicalSketchDetailResponse getSketchDetailForCreate(UUID id) {
        softGrnPermService.checkCreate();
        return technicalSketchService.buildDetailResponse(id);
    }
}
