package org.be.manager.rad.repository;

import io.lettuce.core.dynamic.annotation.Param;
import org.be.manager.entity.Draft;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface DraftRepository extends JpaRepository<Draft, UUID> {
        boolean existsByDraftNameOrDrawing_Id(String draftName, UUID drawingId);
    @Query("""
    SELECT d FROM Draft d
    LEFT JOIN FETCH d.drawing
    LEFT JOIN FETCH d.user
    LEFT JOIN FETCH d.technicalSketches
    LEFT JOIN FETCH d.proposal p
    LEFT JOIN FETCH p.application a
    LEFT JOIN FETCH a.approvals ap
    LEFT JOIN FETCH ap.user
""")
    List<Draft> listAllDraft();

    @Query("""
    SELECT d FROM Draft d
    LEFT JOIN FETCH d.drawing
    LEFT JOIN FETCH d.user
    LEFT JOIN FETCH d.technicalSketches
    LEFT JOIN FETCH d.proposal p
    LEFT JOIN FETCH p.application a
    LEFT JOIN FETCH a.approvals ap
    LEFT JOIN FETCH ap.user
    WHERE d.id = :id
""")
    Optional<Draft> findFullById(@Param("id") UUID id);

//    boolean existsByDraftNameOrDrawingId(String draftName, UUID drawingId);
}
