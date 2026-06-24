package org.be.manager.plan.service.interfaces.execution;

import org.be.manager.plan.dto.request.execution.CreateTaskExecutionRequest;
import org.be.manager.shared.dto.response.CreateUpdateResponse;

public interface IExecutionDomainService {

    CreateUpdateResponse createExecution(CreateTaskExecutionRequest request);
}
