package org.be.manager.application.service.impl.replacementorder;

import lombok.RequiredArgsConstructor;
import org.be.manager.application.dto.request.application.ApplicationRequest;
import org.be.manager.application.dto.request.replacementorder.CreateReplacementOrderRequest;
import org.be.manager.application.dto.request.replacementorder.UpdateReplacementOrderRequest;
import org.be.manager.application.dto.response.replacementorder.ReplacementOrderDetailDto;
import org.be.manager.application.dto.response.replacementorder.ReplacementOrderSummaryDto;
import org.be.manager.application.dto.response.replacementorder.ReplacementOrderTableDto;
import org.be.manager.application.mapper.ReplacementOrderMapper;
import org.be.manager.application.repository.QCRepository;
import org.be.manager.application.repository.ReplacementOrderRepository;
import org.be.manager.application.repository.SoftGrnRepository;
import org.be.manager.application.service.interfaces.application.IApplicationDomainService;
import org.be.manager.application.service.interfaces.replacementorder.IReplacementOrderDomainService;
import org.be.manager.application.service.interfaces.softgrn.ISoftGrnDomainService;
import org.be.manager.application.exception.ApplicationErrorCode;
import org.be.manager.exception.AppException;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.entity.Application;
import org.be.manager.entity.QC;
import org.be.manager.entity.ReplacementOrder;
import org.be.manager.entity.SoftGrn;
import org.be.manager.enums.ApplicationStatus;
import org.be.manager.enums.ApplicationType;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Comparator;
import java.util.List;
import java.util.Locale;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ReplacementOrderDomainService implements IReplacementOrderDomainService {

    private final ReplacementOrderRepository replacementOrderRepository;
    private final SoftGrnRepository softGrnRepository;
    private final QCRepository qcRepository;
    private final IApplicationDomainService applicationService;
    private final org.be.manager.application.repository.ApplicationRepository applicationRepository;
    private final ReplacementOrderMapper replacementOrderMapper;
    private final ISoftGrnDomainService softGrnDomainService;

    @Override
    @Transactional(readOnly = true)
    public void checkUpdate(UUID id) {
        ReplacementOrder ro = replacementOrderRepository.findById(id)
                .orElseThrow(() -> new AppException(ApplicationErrorCode.REPLACEMENT_ORDER_NOT_FOUND, "Không tìm thấy đơn sản xuất bù"));

        Application app = ro.getApplication();
        if (app == null) {
            throw new AppException(ApplicationErrorCode.REPLACEMENT_ORDER_NO_APPLICATION, "Replacement Order không gắn Application");
        }
        if (app.getApplicationStatus() != ApplicationStatus.REJECTED) {
            throw new AppException(ApplicationErrorCode.REPLACEMENT_ORDER_UPDATE_NOT_REJECTED, "Chỉ có thể cập nhật Replacement Order khi trạng thái là REJECTED");
        }
    }

    @Override
    @Transactional
    public CreateUpdateResponse update(UUID id, UpdateReplacementOrderRequest request) {
        checkUpdate(id);

        ReplacementOrder ro = replacementOrderRepository.findById(id)
                .orElseThrow(() -> new AppException(ApplicationErrorCode.REPLACEMENT_ORDER_NOT_FOUND, "Không tìm thấy đơn sản xuất bù"));

        Application app = ro.getApplication();
        if (app == null) {
            throw new AppException(ApplicationErrorCode.REPLACEMENT_ORDER_NO_APPLICATION, "Replacement Order không gắn Application");
        }

        app.setTitle(request.getTitle().trim());
        applicationRepository.save(app);

        applicationService.resubmitApplication(app.getId());

        return new CreateUpdateResponse(id);
    }

    @Transactional(readOnly = true)
    public List<ReplacementOrderTableDto> listAll(String titleFilter) {
        List<ReplacementOrder> rows = replacementOrderRepository.findAll();
        List<ReplacementOrderTableDto> mapped =
            rows.stream()
                .map(this::toTableDtoWithSoftGrnFlag)
                .collect(Collectors.toList());
        if (titleFilter != null && !titleFilter.isBlank()) {
            String q = titleFilter.trim().toLowerCase(Locale.ROOT);
            mapped =
                    mapped.stream()
                    .filter(r -> r != null
                        && r.getTitle() != null
                        && r.getTitle().toLowerCase(Locale.ROOT).contains(q))
                            .collect(Collectors.toList());
        }
        mapped.sort(
                Comparator.comparing(
                ReplacementOrderTableDto::getCreatedAt,
                        Comparator.nullsLast(Comparator.reverseOrder())));
        return mapped;
    }

    private ReplacementOrderTableDto toTableDtoWithSoftGrnFlag(ReplacementOrder replacementOrder) {
        ReplacementOrderTableDto dto = replacementOrderMapper.toTableResponse(replacementOrder);
        UUID replacementOrderId = replacementOrder != null ? replacementOrder.getId() : null;
        boolean softGrnCreated = replacementOrderId != null
                && softGrnRepository.existsByReplacementOrder_Id(replacementOrderId);
        dto.setSoftGrnCreated(softGrnCreated);
        return dto;
    }

    @Override
    @Transactional(readOnly = true)
    public List<ReplacementOrderSummaryDto> getReplacementOrderSummariesForSoftGrnCreate() {
        return listAll(null).stream()
                .filter(this::isAvailableForSoftGrn)
                .map(this::toReplacementOrderSummary)
                .toList();
    }

    @Transactional(readOnly = true)
    public ReplacementOrderDetailDto getById(UUID id) {
        ReplacementOrder ro = replacementOrderRepository.findById(id)
                .orElseThrow(() -> new AppException(ApplicationErrorCode.REPLACEMENT_ORDER_NOT_FOUND, "Không tìm thấy đơn sản xuất bù"));
        return replacementOrderMapper.toDetailResponse(ro);
    }

    @Transactional(readOnly = true)
    public ReplacementOrderDetailDto viewDetailReplacementOrderByApplicationId(UUID id) {
        ReplacementOrder ro = replacementOrderRepository.findByApplicationId(id)
                .orElseThrow(() -> new AppException(ApplicationErrorCode.REPLACEMENT_ORDER_NOT_FOUND, "Không tìm thấy đơn sản xuất bù"));
        return replacementOrderMapper.toDetailResponse(ro);
    }

    @Transactional
    public CreateUpdateResponse create(CreateReplacementOrderRequest request) {
        SoftGrn softGrn = softGrnRepository.findById(request.getSoftGrnId())
                .orElseThrow(() -> new AppException(ApplicationErrorCode.SOFT_GRN_NOT_FOUND, "Không tìm thấy Soft GRN"));

        softGrnDomainService.requireSoftGrnApproved(softGrn);

        QC qc = pickLatestQc(request.getSoftGrnId());
        if (qc == null) {
            throw new AppException(ApplicationErrorCode.REPLACEMENT_ORDER_NO_QC, "Chưa có QC cho Soft GRN này — không thể tạo đơn sản xuất bù");
        }

        if (replacementOrderRepository.existsByQc_Id(qc.getId())) {
            throw new AppException(ApplicationErrorCode.REPLACEMENT_ORDER_ALREADY_EXISTS, "Đã tồn tại đơn sản xuất bù cho QC của Soft GRN này");
        }

        Application application = applicationService.createApplication(
                new ApplicationRequest(request.getTitle().trim(), ApplicationType.RO));

        ReplacementOrder ro = new ReplacementOrder();
        ro.setApplication(application);
        ro.setQc(qc);
        ReplacementOrder saved = replacementOrderRepository.save(ro);

        applicationService.createLog(
                application,
                "CREATE_REPLACEMENT_ORDER",
                null,
                application.getApplicationStatus() != null ? application.getApplicationStatus().name() : null,
                "Tạo đơn sản xuất bù thành công",
                1,
                true,
                false
        );

        return new CreateUpdateResponse(saved.getId());
    }

    private QC pickLatestQc(UUID softGrnId) {
        return qcRepository.findBySoftGrn_Id(softGrnId).stream()
                .filter(q -> q.getApplication() != null && q.getApplication().getCreateAt() != null)
                .max(Comparator.comparing(q -> q.getApplication().getCreateAt()))
                .orElse(null);
    }

    @Override
    @Transactional
    public CreateUpdateResponse approve(UUID id, String comment) {
        ReplacementOrder ro = replacementOrderRepository.findById(id)
                .orElseThrow(() -> new AppException(ApplicationErrorCode.REPLACEMENT_ORDER_NOT_FOUND, "Không tìm thấy đơn sản xuất bù"));
        Application app = ro.getApplication();
        if (app == null) {
            throw new AppException(ApplicationErrorCode.REPLACEMENT_ORDER_NO_APPLICATION, "Replacement Order không gắn Application");
        }
        applicationService.approveApplication(app.getId(), comment);
        return new CreateUpdateResponse(id);
    }

    @Override
    @Transactional
    public CreateUpdateResponse reject(UUID id, String comment) {
        ReplacementOrder ro = replacementOrderRepository.findById(id)
                .orElseThrow(() -> new AppException(ApplicationErrorCode.REPLACEMENT_ORDER_NOT_FOUND, "Không tìm thấy đơn sản xuất bù"));
        Application app = ro.getApplication();
        if (app == null) {
            throw new AppException(ApplicationErrorCode.REPLACEMENT_ORDER_NO_APPLICATION, "Replacement Order không gắn Application");
        }
        applicationService.rejectApplication(app.getId(), comment);
        return new CreateUpdateResponse(id);
    }

    private boolean isAvailableForSoftGrn(ReplacementOrderTableDto replacementOrder) {
        return replacementOrder != null
                && replacementOrder.getApplication() != null
                && replacementOrder.getApplication().getApplicationStatus() == ApplicationStatus.APPROVED
                && !replacementOrder.isSoftGrnCreated();
    }

    private ReplacementOrderSummaryDto toReplacementOrderSummary(ReplacementOrderTableDto replacementOrder) {
        return new ReplacementOrderSummaryDto(
                replacementOrder.getId(),
                replacementOrder.getTitle(),
                replacementOrder.getApplication() != null
                        ? replacementOrder.getApplication().getApplicationStatus()
                        : null,
                replacementOrder.isSoftGrnCreated());
    }
}

