package org.be.manager.plan.service.interfaces.productivity;

import org.be.manager.plan.dto.request.productivity.UpdateProductivityRequest;
import org.be.manager.shared.dto.response.CreateUpdateResponse;

import java.util.UUID;

public interface IProductivityService {

    CreateUpdateResponse updateProductivity(UUID productivityId, UpdateProductivityRequest request);
}
