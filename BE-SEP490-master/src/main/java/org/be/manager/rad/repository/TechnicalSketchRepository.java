package org.be.manager.rad.repository;

import io.lettuce.core.dynamic.annotation.Param;
import org.be.manager.entity.TechnicalSketch;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;
@Repository
public interface TechnicalSketchRepository extends JpaRepository<TechnicalSketch, UUID> {
    @Query("""
    SELECT DISTINCT t FROM TechnicalSketch t
    LEFT JOIN FETCH t.draft
    LEFT JOIN FETCH t.user
    LEFT JOIN FETCH t.technicalSketchFabrics tsf
    LEFT JOIN FETCH tsf.fabricCategory
    LEFT JOIN FETCH t.proposal p
    LEFT JOIN FETCH p.application
    LEFT JOIN FETCH t.records
""")
    List<TechnicalSketch> listAllTechnicalSketch();

    @Query("""
    SELECT DISTINCT t FROM TechnicalSketch t
    LEFT JOIN FETCH t.draft
    LEFT JOIN FETCH t.user
    LEFT JOIN FETCH t.technicalSketchFabrics tsf
    LEFT JOIN FETCH tsf.fabricCategory
    LEFT JOIN FETCH t.proposal p
    LEFT JOIN FETCH p.application
    LEFT JOIN FETCH t.records
    WHERE t.id = :id
""")
    Optional<TechnicalSketch> findFullById(@Param("id") UUID id);
}
