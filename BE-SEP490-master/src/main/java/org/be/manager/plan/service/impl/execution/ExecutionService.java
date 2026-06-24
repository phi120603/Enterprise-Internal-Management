package org.be.manager.plan.service.impl.execution;

import lombok.RequiredArgsConstructor;
import org.be.manager.plan.dto.request.execution.CreateTaskExecutionRequest;
import org.be.manager.plan.service.interfaces.execution.IExecutionDomainService;
import org.be.manager.plan.service.interfaces.execution.IExecutionService;
import org.be.manager.plan.service.interfaces.execution.IExecutionPermService;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ExecutionService implements IExecutionService {

    @Autowired
    private IExecutionDomainService executionDomainService;

    @Autowired
    private IExecutionPermService executionPermService;

    @Override
    public CreateUpdateResponse createExecution(CreateTaskExecutionRequest request) {
        executionPermService.checkExecutionCreate(request.getTaskId());
        return executionDomainService.createExecution(request);
    }
}
