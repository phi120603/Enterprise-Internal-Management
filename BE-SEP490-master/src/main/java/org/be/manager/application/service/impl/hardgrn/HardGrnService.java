package org.be.manager.application.service.impl.hardgrn;

import lombok.RequiredArgsConstructor;
import org.be.manager.application.dto.request.hardgrn.CreateHardGrnRequest;
import org.be.manager.application.dto.request.hardgrn.UpdateHardGrnRequest;
import org.be.manager.application.dto.response.application.ApprovalResponse;
import org.be.manager.application.dto.response.hardgrn.HardGrnCreateContextResponse;
import org.be.manager.application.dto.response.hardgrn.HardGrnDetailDto;
import org.be.manager.application.dto.response.hardgrn.HardGrnDetailResponse;
import org.be.manager.application.dto.response.hardgrn.HardGrnTableDto;
import org.be.manager.application.dto.response.hardgrn.HardGrnTableResponse;
import org.be.manager.application.dto.response.hardgrn.HardGrnUpdateContextResponse;
import org.be.manager.application.dto.response.softgrn.SoftGrnDetailResponse;
import org.be.manager.application.dto.response.softgrn.SoftGrnSummaryDto;
import org.be.manager.application.service.interfaces.hardgrn.IHardGrnDomainService;
import org.be.manager.application.service.interfaces.hardgrn.IHardGrnPermService;
import org.be.manager.application.service.interfaces.hardgrn.IHardGrnService;
import org.be.manager.application.service.interfaces.softgrn.ISoftGrnService;
import org.be.manager.entity.Application;
import org.be.manager.entity.HardGrn;
import org.be.manager.enums.ApplicationStatus;
import org.be.manager.enums.ApprovedStatus;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.springframework.stereotype.Service;

import java.util.Comparator;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class HardGrnService implements IHardGrnService {

    private final IHardGrnDomainService hardGrnDomainService;
    private final IHardGrnPermService hardGrnPermService;
    private final org.be.manager.application.service.interfaces.softgrn.ISoftGrnDomainService softGrnDomainService;
    private final ISoftGrnService softGrnService;

    @Override
    public HardGrnTableResponse listAll(String titleFilter) {
        hardGrnPermService.checkListAll();
        List<HardGrnTableDto> hardGrns = hardGrnDomainService.listAll(titleFilter);
        return new HardGrnTableResponse(hardGrns, hardGrnPermService.buildHardGrnTablePerms());
    }

    @Override
    public HardGrnCreateContextResponse getHardGrnCreateContext() {
        hardGrnPermService.checkCreate();
        List<SoftGrnSummaryDto> softGrnList = softGrnDomainService.getSoftGrnSummariesForHardGrnCreate();
        return new HardGrnCreateContextResponse(softGrnList);
    }

    @Override
    public HardGrnDetailResponse getById(UUID id) {
        hardGrnPermService.checkGetById(id);
        return buildDetailResponse(id);
    }

    @Override
    public HardGrnDetailResponse viewDetailHardGrnByApplicationId(UUID id) {
        hardGrnPermService.checkViewByApplicationId(id);
        HardGrnDetailDto dto = hardGrnDomainService.viewDetailHardGrnByApplicationId(id);
        return buildHardGrnDetailResponse(dto);
    }

    @Override
    public HardGrnDetailResponse buildDetailResponse(UUID id) {
        HardGrnDetailDto dto = hardGrnDomainService.getById(id);
        return buildHardGrnDetailResponse(dto);
    }

    @Override
    public HardGrnUpdateContextResponse getHardGrnUpdateContext(UUID id) {
        hardGrnPermService.checkUpdate(id);
        hardGrnDomainService.checkUpdate(id);
        HardGrnDetailDto dto = hardGrnDomainService.getById(id);
        return new HardGrnUpdateContextResponse(dto);
    }

    private HardGrnDetailResponse buildHardGrnDetailResponse(HardGrnDetailDto dto) {
        int currentStep = resolveCurrentStep(dto);
        boolean needReview = currentStep > 0;
        ApplicationStatus applicationStatus = dto.getApplication() != null
            ? dto.getApplication().getApplicationStatus()
            : null;
        return new HardGrnDetailResponse(
                dto,
                currentStep,
                needReview,
            hardGrnPermService.buildHardGrnDetailPerms(currentStep, applicationStatus));
    }

    private int resolveCurrentStep(HardGrnDetailDto dto) {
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
    public CreateUpdateResponse create(CreateHardGrnRequest request) {
        hardGrnPermService.checkCreate();
        return hardGrnDomainService.create(request);
    }

    @Override
    public CreateUpdateResponse update(UUID id, UpdateHardGrnRequest request) {
        hardGrnPermService.checkUpdate(id);
        return hardGrnDomainService.update(id, request);
    }

    @Override
    public void syncInventoryOnApproval(Application application) {
        hardGrnDomainService.syncInventoryOnApproval(application);
    }

    @Override
    public void requireHardGrnApproved(HardGrn hardGrn) {
        hardGrnDomainService.requireHardGrnApproved(hardGrn);
    }

    @Override
    public CreateUpdateResponse approve(UUID id, String comment) {
        hardGrnPermService.checkApprove(id);
        return hardGrnDomainService.approve(id, comment);
    }

    @Override
    public CreateUpdateResponse reject(UUID id, String comment) {
        hardGrnPermService.checkReject(id);
        return hardGrnDomainService.reject(id, comment);
    }

    @Override
    public SoftGrnDetailResponse getSoftGrnDetailForCreate(UUID id) {
        hardGrnPermService.checkCreate();
        return softGrnService.buildDetailResponse(id);
    }
}
