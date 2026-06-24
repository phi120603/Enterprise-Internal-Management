package org.be.manager.rad.repository;

import org.be.manager.entity.Drawing;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface DrawingRepository extends JpaRepository<Drawing, UUID> {
    boolean existsByDrawingNameOrDrawingCode(String drawingName, String drawingCode);

    @Query("""
    SELECT d FROM Drawing d
    LEFT JOIN FETCH d.plan
    LEFT JOIN FETCH d.drafts
    LEFT JOIN FETCH d.user
""")
    List<Drawing> findAllFull();

    @Query("""
    SELECT d FROM Drawing d
    LEFT JOIN FETCH d.drafts
    LEFT JOIN FETCH d.plan
    LEFT JOIN FETCH d.user
    WHERE d.id = :id
""")
    Optional<Drawing> getDrawingDetail(@Param("id") UUID id);


}
