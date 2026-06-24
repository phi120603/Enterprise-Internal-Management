package org.be.manager.application.service.impl.replacementorder;

import lombok.RequiredArgsConstructor;
import org.be.manager.application.dto.request.replacementorder.CreateReplacementOrderRequest;
import org.be.manager.application.dto.request.replacementorder.UpdateReplacementOrderRequest;
import org.be.manager.application.dto.response.application.ApprovalResponse;
import org.be.manager.application.dto.response.replacementorder.ReplacementOrderCreateContextResponse;
import org.be.manager.application.dto.response.replacementorder.ReplacementOrderDetailDto;
import org.be.manager.application.dto.response.replacementorder.ReplacementOrderDetailResponse;
import org.be.manager.application.dto.response.replacementorder.ReplacementOrderTableDto;
import org.be.manager.application.dto.response.replacementorder.ReplacementOrderTableResponse;
import org.be.manager.application.dto.response.replacementorder.ReplacementOrderUpdateContextResponse;
import org.be.manager.application.service.interfaces.replacementorder.IReplacementOrderDomainService;
import org.be.manager.application.service.interfaces.replacementorder.IReplacementOrderPermService;
import org.be.manager.application.service.interfaces.replacementorder.IReplacementOrderService;
import org.be.manager.application.dto.response.softgrn.SoftGrnDetailResponse;
import org.be.manager.application.service.interfaces.softgrn.ISoftGrnDomainService;
import org.be.manager.application.service.interfaces.softgrn.ISoftGrnService;
import org.be.manager.enums.ApplicationStatus;
import org.be.manager.enums.ApprovedStatus;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.springframework.stereotype.Service;

import java.util.Comparator;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ReplacementOrderService implements IReplacementOrderService {

    private final IReplacementOrderDomainService replacementOrderDomainService;
    private final IReplacementOrderPermService replacementOrderPermService;
    private final ISoftGrnDomainService softGrnDomainService;
    private final ISoftGrnService softGrnService;

    @Override
    public ReplacementOrderTableResponse listAll(String titleFilter) {
        replacementOrderPermService.checkListAll();
        List<ReplacementOrderTableDto> replacementOrders = replacementOrderDomainService.listAll(titleFilter);
        return new ReplacementOrderTableResponse(replacementOrders, replacementOrderPermService.buildReplacementOrderTablePerms());
    }

    @Override
    public ReplacementOrderCreateContextResponse getReplacementOrderCreateContext() {
        replacementOrderPermService.checkCreate();
        return new ReplacementOrderCreateContextResponse(
                softGrnDomainService.getSoftGrnSummariesForReplacementOrderCreate());
    }

    @Override
    public ReplacementOrderDetailResponse getById(UUID id) {
        replacementOrderPermService.checkGetById(id);
        ReplacementOrderDetailDto dto = replacementOrderDomainService.getById(id);
        return buildReplacementOrderDetailResponse(dto);
    }

    @Override
    public ReplacementOrderDetailResponse viewDetailReplacementOrderByApplicationId(UUID id) {
        replacementOrderPermService.checkViewByApplicationId(id);
        ReplacementOrderDetailDto dto = replacementOrderDomainService.viewDetailReplacementOrderByApplicationId(id);
        return buildReplacementOrderDetailResponse(dto);
    }

    @Override
    public ReplacementOrderUpdateContextResponse getReplacementOrderUpdateContext(UUID id) {
        replacementOrderPermService.checkUpdate(id);
        replacementOrderDomainService.checkUpdate(id);
        ReplacementOrderDetailDto dto = replacementOrderDomainService.getById(id);
        return new ReplacementOrderUpdateContextResponse(dto);
    }

    private ReplacementOrderDetailResponse buildReplacementOrderDetailResponse(ReplacementOrderDetailDto dto) {
        int currentStep = resolveCurrentStep(dto);
        boolean needReview = currentStep > 0;
        ApplicationStatus applicationStatus = dto.getApplication() != null
            ? dto.getApplication().getApplicationStatus()
            : null;
        return new ReplacementOrderDetailResponse(
                dto,
                currentStep,
                needReview,
            replacementOrderPermService.buildReplacementOrderDetailPerms(currentStep, applicationStatus));
    }

    private int resolveCurrentStep(ReplacementOrderDetailDto dto) {
        if (dto.getApplication() == null || dto.getApplication().getApproval() == null) {
            return 0;
        }

        return dto.getApplication().getApproval().stream()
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
    public CreateUpdateResponse create(CreateReplacementOrderRequest request) {
        replacementOrderPermService.checkCreate();
        return replacementOrderDomainService.create(request);
    }

    @Override
    public CreateUpdateResponse update(UUID id, UpdateReplacementOrderRequest request) {
        replacementOrderPermService.checkUpdate(id);
        return replacementOrderDomainService.update(id, request);
    }

    @Override
    public CreateUpdateResponse approve(UUID id, String comment) {
        replacementOrderPermService.checkApprove(id);
        return replacementOrderDomainService.approve(id, comment);
    }

    @Override
    public CreateUpdateResponse reject(UUID id, String comment) {
        replacementOrderPermService.checkReject(id);
        return replacementOrderDomainService.reject(id, comment);
    }

    @Override
    public SoftGrnDetailResponse getSoftGrnDetailForCreate(UUID id) {
        replacementOrderPermService.checkCreate();
        return softGrnService.buildDetailResponse(id);
    }
}
