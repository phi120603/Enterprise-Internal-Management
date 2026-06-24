package org.be.manager.plan.service.interfaces.productivity;

import org.be.manager.entity.PlanTask;
import org.be.manager.entity.ProductivityConfig;
import org.be.manager.plan.dto.request.productivity.CreateProductivityRequest;
import org.be.manager.plan.dto.request.productivity.UpdateProductivityRequest;
import org.be.manager.shared.dto.response.CreateUpdateResponse;

import java.util.UUID;

public interface IProductivityDomainService {

    CreateUpdateResponse updateProductivity(UUID id, UpdateProductivityRequest req);

    ProductivityConfig createProductivity(PlanTask task, CreateProductivityRequest req);
}
