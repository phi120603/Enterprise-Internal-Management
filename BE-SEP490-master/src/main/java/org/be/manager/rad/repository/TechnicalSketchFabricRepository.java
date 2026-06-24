package org.be.manager.rad.repository;

import org.be.manager.entity.TechnicalSketchFabric;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.UUID;

public interface TechnicalSketchFabricRepository extends JpaRepository<TechnicalSketchFabric, UUID> {
    List<TechnicalSketchFabric> findByTechnicalSketchId(UUID technicalSketchId);

    @Query("""
    SELECT tsf FROM TechnicalSketchFabric tsf
    JOIN tsf.technicalSketch ts
    JOIN ts.draft d
    JOIN d.drawing dr
    WHERE dr.plan.id = :planId
    AND ts.sketchStatus = org.be.manager.enums.SketchStatus.APPROVED
    AND ts.version = (
        SELECT MAX(ts2.version)
        FROM TechnicalSketch ts2
        WHERE ts2.draft.id = d.id
        AND ts2.sketchStatus = org.be.manager.enums.SketchStatus.APPROVED
    )
""")
    List<TechnicalSketchFabric> findLatestApprovedByPlanId(@Param("planId") UUID planId);

    void deleteAllByTechnicalSketchId(UUID technicalSketchId);
}
