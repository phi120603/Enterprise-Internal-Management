package org.be.manager.plan.repository;

import org.be.manager.entity.TaskExecution;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface TaskExecutionRepository extends JpaRepository<TaskExecution, UUID> {
    List<TaskExecution> findByTask_Id(UUID taskId);
}
