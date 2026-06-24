package org.be.manager.plan.repository;

import org.be.manager.entity.PlanTask;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface PlanTaskRepository extends JpaRepository<PlanTask, UUID> {
    List<PlanTask> findByPlanPhase_Id(UUID phaseId);
}
