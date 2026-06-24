package org.be.manager.plan.service.impl.productivity;

import lombok.RequiredArgsConstructor;
import jakarta.transaction.Transactional;
import org.be.manager.entity.PlanTask;
import org.be.manager.entity.ProductivityConfig;
import org.be.manager.plan.dto.request.productivity.CreateProductivityRequest;
import org.be.manager.plan.dto.request.productivity.UpdateProductivityRequest;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.plan.repository.ProductivityRepository;
import org.be.manager.exception.AppException;
import org.be.manager.plan.exception.PlanErrorCode;
import org.be.manager.plan.service.interfaces.productivity.IProductivityDomainService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ProductivityDomainService implements IProductivityDomainService {

    @Autowired
    private ProductivityRepository productivityRepository;

    @Override
    @Transactional
    public CreateUpdateResponse updateProductivity(UUID id, UpdateProductivityRequest req) {
        ProductivityConfig config = productivityRepository.findById(id)
                .orElseThrow(() -> new AppException(PlanErrorCode.PRODUCTIVITY_NOT_FOUND, "Không tìm thấy năng suất với id: " + id));

        if (req.getProductivity() <= 0) {
            throw new AppException(PlanErrorCode.PRODUCTIVITY_MUST_BE_POSITIVE, "Sản lượng 1 ngày phải lớn hơn 0");
        }
        if (req.getWorkingHoursPerDay() <= 0) {
            throw new AppException(PlanErrorCode.PRODUCTIVITY_WORKING_HOURS_ZERO, "Số giờ làm trong ngày không thể bằng 0");
        }
        if (req.getWorkingHoursPerDay() > 24) {
            throw new AppException(PlanErrorCode.PRODUCTIVITY_WORKING_HOURS_EXCEEDS_24H, "Số giờ làm không hợp lệ (>24h)");
        }

        config.setProductivity(req.getProductivity());
        config.setUnit(req.getUnit());
        config.setWorkingHoursPerDay(req.getWorkingHoursPerDay());

        PlanTask task = config.getPlanTask();
        task.setProductivitySnapshot(req.getProductivity());
        task.setWorkingHoursSnapshot(req.getWorkingHoursPerDay());

        return new CreateUpdateResponse(config.getId());
    }

    @Override
    @Transactional
    public ProductivityConfig createProductivity(PlanTask task, CreateProductivityRequest req) {
        ProductivityConfig config = new ProductivityConfig();

        if (req.getProductivity() <= 0) {
            throw new AppException(PlanErrorCode.PRODUCTIVITY_MUST_BE_POSITIVE, "Sản lượng 1 ngày phải lớn hơn 0");
        }
        if (req.getWorkingHoursPerDay() <= 0) {
            throw new AppException(PlanErrorCode.PRODUCTIVITY_WORKING_HOURS_ZERO, "Số giờ làm trong ngày không thể bằng 0");
        }
        if (req.getWorkingHoursPerDay() > 24) {
            throw new AppException(PlanErrorCode.PRODUCTIVITY_WORKING_HOURS_EXCEEDS_24H, "Số giờ làm không hợp lệ (>24h)");
        }

        config.setPlanTask(task);
        config.setProductivity(req.getProductivity());
        config.setUnit(req.getUnit());
        config.setWorkingHoursPerDay(req.getWorkingHoursPerDay());

        return productivityRepository.save(config);
    }
}
