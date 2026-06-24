package org.be.manager.plan.repository;

import org.be.manager.entity.PlanPhase;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface PlanPhaseRepository extends JpaRepository<PlanPhase, UUID> {
    List<PlanPhase> findByPlan_Id(UUID planId);

    @Query("SELECT p FROM PlanPhase p " +
            "LEFT JOIN FETCH p.tasks t " +
            "LEFT JOIN FETCH t.productivityConfig " +
            "WHERE p.id = :phaseId")
    Optional<PlanPhase> findByIdWithTasksAndProductivity(@Param("phaseId") UUID phaseId);
}
