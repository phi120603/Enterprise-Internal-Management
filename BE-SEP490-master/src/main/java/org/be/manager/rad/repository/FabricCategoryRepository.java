package org.be.manager.rad.repository;

import org.be.manager.entity.FabricCategory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface FabricCategoryRepository extends JpaRepository<FabricCategory, UUID> {
    boolean existsByFabricCategoryName(String fabricCategoryName);

    Optional<FabricCategory> findByFabricCategoryNameAndMaterial(String fabricCategoryName, String material);

    @Query("""
    SELECT fc FROM FabricCategory fc
    LEFT JOIN FETCH fc.technicalSketchFabrics tsf
    LEFT JOIN FETCH tsf.technicalSketch t
    LEFT JOIN FETCH t.draft
    LEFT JOIN FETCH t.user
""")
    List<FabricCategory> findAllFull();

    @Query("""
    SELECT fc FROM FabricCategory fc
    LEFT JOIN FETCH fc.technicalSketchFabrics tsf
    LEFT JOIN FETCH tsf.technicalSketch t
    LEFT JOIN FETCH t.draft
    LEFT JOIN FETCH t.user
    WHERE fc.id = :id
""")
    Optional<FabricCategory> getFabricDetail(@Param("id") UUID id);
}
