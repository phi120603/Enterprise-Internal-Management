
package org.be.manager.application.repository;

import org.be.manager.entity.Proposal;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface ProposalRepository extends JpaRepository<Proposal, UUID> {
    @Query("""
    SELECT p FROM Proposal p
    LEFT JOIN FETCH p.application a
    LEFT JOIN FETCH a.user
    LEFT JOIN FETCH a.approvals ap
    LEFT JOIN FETCH ap.user
    LEFT JOIN FETCH p.draft
    LEFT JOIN FETCH p.technicalSketch
""")
    List<Proposal> findAllFull();

    @Query("""
    SELECT p FROM Proposal p
    LEFT JOIN FETCH p.application a
    LEFT JOIN FETCH a.user
    LEFT JOIN FETCH a.approvals ap
    LEFT JOIN FETCH ap.user
    LEFT JOIN FETCH p.draft
    LEFT JOIN FETCH p.technicalSketch
    WHERE p.id = :id
    """)
    Optional<Proposal> findFullById(UUID id);

    @Query("""
        SELECT p FROM Proposal p
        LEFT JOIN FETCH p.application a
        LEFT JOIN FETCH a.user
        LEFT JOIN FETCH a.approvals ap
        LEFT JOIN FETCH ap.user
        LEFT JOIN FETCH p.draft
        LEFT JOIN FETCH p.technicalSketch
        WHERE a.id = :applicationId
    """)
    Optional<Proposal> findFullByApplicationId(@Param("applicationId") UUID applicationId);
}
