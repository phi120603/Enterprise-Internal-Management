package org.be.manager.plan.repository;

import org.be.manager.entity.Plan;
import org.be.manager.enums.PlanStatus;
import org.be.manager.enums.PlanType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;
import java.util.UUID;

public interface PlanRepository extends JpaRepository<Plan, UUID> {
    boolean existsByDesignPlanIdAndPlanType(UUID id, PlanType planType);
    
    @Query("SELECT p FROM Plan p WHERE p.project.id = :projectId AND p.planType = :planType AND p.planStatus = :status ORDER BY p.createdTime DESC LIMIT 1")
    Optional<Plan> findFirstDonePlanByProjectAndType(@Param("projectId") UUID projectId, @Param("planType") PlanType planType, @Param("status") PlanStatus status);
    
    @Query("SELECT p FROM Plan p WHERE p.project.id = :projectId AND p.planStatus = :status ORDER BY p.createdTime DESC LIMIT 1")
    Optional<Plan> findFirstDonePlanByProject(@Param("projectId") UUID projectId, @Param("status") PlanStatus status);
}
