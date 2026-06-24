package org.be.manager.application.repository;

import org.be.manager.entity.OutboundNote;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface OutboundNoteRepository extends JpaRepository<OutboundNote, UUID> {
    Optional<OutboundNote> findByApplicationId(UUID applicationId);
}
