package org.be.manager.application.service.impl.qc;

import lombok.RequiredArgsConstructor;
import org.be.manager.application.dto.request.qc.CreateQcRequest;
import org.be.manager.application.dto.request.qc.UpdateQcRequest;
import org.be.manager.application.dto.response.application.ApprovalResponse;
import org.be.manager.application.dto.response.qc.QcCreateContextResponse;
import org.be.manager.application.dto.response.qc.QcDetailDto;
import org.be.manager.application.dto.response.qc.QcDetailResponse;
import org.be.manager.application.dto.response.qc.QcTableDto;
import org.be.manager.application.dto.response.qc.QcTableResponse;
import org.be.manager.application.dto.response.qc.QcUpdateContextResponse;
import org.be.manager.application.dto.response.softgrn.SoftGrnSummaryDto;
import org.be.manager.application.service.interfaces.qc.IQcApplicationApiDomainService;
import org.be.manager.application.service.interfaces.qc.IQcApplicationApiPermService;
import org.be.manager.application.service.interfaces.qc.IQcApplicationApiService;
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
public class QcApplicationService implements IQcApplicationApiService {

    private final IQcApplicationApiDomainService qcDomainService;
    private final IQcApplicationApiPermService qcPermService;
    private final ISoftGrnDomainService softGrnDomainService;
    private final ISoftGrnService softGrnService;

    @Override
    public QcTableResponse list(String title, Integer page, Integer pageSize, String sortField, String sortDirection) {
        qcPermService.checkList();
        List<QcTableDto> qcs = qcDomainService.list(title, page, pageSize, sortField, sortDirection);
        return new QcTableResponse(qcs, qcPermService.buildQcTablePerms());
    }

    @Override
    public QcCreateContextResponse getQcCreateContext() {
        qcPermService.checkCreateFromSoftGrn();
        List<SoftGrnSummaryDto> softGrnList = softGrnDomainService.getSoftGrnSummariesForQcCreate();
        return new QcCreateContextResponse(softGrnList);
    }

    @Override
    public CreateUpdateResponse createFromSoftGrn(CreateQcRequest req) {
        qcPermService.checkCreateFromSoftGrn();
        return qcDomainService.createFromSoftGrn(req);
    }

    @Override
    public QcDetailResponse getDetail(UUID qcId) {
        qcPermService.checkGetDetail(qcId);
        QcDetailDto dto = qcDomainService.getDetail(qcId);
        return buildQcDetailResponse(dto);
    }

    @Override
    public QcDetailResponse viewDetailQcByApplicationId(UUID applicationId) {
        qcPermService.checkViewByApplicationId(applicationId);
        QcDetailDto dto = qcDomainService.viewDetailQcByApplicationId(applicationId);
        return buildQcDetailResponse(dto);
    }

    @Override
    public QcUpdateContextResponse getQcUpdateContext(UUID id) {
        qcPermService.checkUpdate(id);
        qcDomainService.checkUpdate(id);
        QcDetailDto dto = qcDomainService.getDetail(id);
        return new QcUpdateContextResponse(dto);
    }

    private QcDetailResponse buildQcDetailResponse(QcDetailDto dto) {
        int currentStep = resolveCurrentStep(dto);
        boolean needReview = currentStep > 0;
        ApplicationStatus applicationStatus = dto.getApplication() != null
            ? dto.getApplication().getApplicationStatus()
            : null;
        return new QcDetailResponse(
                dto,
                currentStep,
                needReview,
            qcPermService.buildQcDetailPerms(currentStep, applicationStatus));
    }

    private int resolveCurrentStep(QcDetailDto dto) {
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
    public CreateUpdateResponse update(UUID id, UpdateQcRequest req) {
        qcPermService.checkUpdate(id);
        return qcDomainService.update(id, req);
    }

    @Override
    public CreateUpdateResponse approve(UUID qcId, String comment) {
        qcPermService.checkApprove(qcId);
        return qcDomainService.approve(qcId, comment);
    }

    @Override
    public CreateUpdateResponse reject(UUID qcId, String comment) {
        qcPermService.checkReject(qcId);
        return qcDomainService.reject(qcId, comment);
    }

    @Override
    public SoftGrnDetailResponse getSoftGrnDetailForCreate(UUID id) {
        qcPermService.checkCreateFromSoftGrn();
        return softGrnService.buildDetailResponse(id);
    }

    @Override
    public QcDetailResponse buildDetailResponse(UUID id) {
        QcDetailDto dto = qcDomainService.getDetail(id);
        return buildQcDetailResponse(dto);
    }
}
