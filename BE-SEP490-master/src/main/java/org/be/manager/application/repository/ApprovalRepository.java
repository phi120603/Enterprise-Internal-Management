package org.be.manager.application.repository;

import org.be.manager.entity.Approval;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface ApprovalRepository extends JpaRepository<Approval, UUID> {

        List<Approval> findAllByApplication_IdOrderByStepNoAsc(UUID applicationId);

}

