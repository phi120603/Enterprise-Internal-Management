package org.be.manager.application.repository;

import org.be.manager.entity.Subcontractor;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface SubcontractorRepository extends JpaRepository<Subcontractor, UUID> {
    Optional<Subcontractor> findFirstByParty_Id(UUID partyId);
}
