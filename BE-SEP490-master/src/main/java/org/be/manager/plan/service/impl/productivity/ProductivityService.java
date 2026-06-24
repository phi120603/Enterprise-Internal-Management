package org.be.manager.plan.service.impl.productivity;

import lombok.RequiredArgsConstructor;
import org.be.manager.plan.dto.request.productivity.UpdateProductivityRequest;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.plan.service.interfaces.productivity.IProductivityDomainService;
import org.be.manager.plan.service.interfaces.productivity.IProductivityPermService;
import org.be.manager.plan.service.interfaces.productivity.IProductivityService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ProductivityService implements IProductivityService {

    @Autowired
    private IProductivityDomainService productivityDomainService;

    @Autowired
    private IProductivityPermService productivityPermService;

    @Override
    public CreateUpdateResponse updateProductivity(UUID productivityId, UpdateProductivityRequest request) {
        productivityPermService.checkProductivityUpdate(productivityId);
        return productivityDomainService.updateProductivity(productivityId, request);
    }
}
