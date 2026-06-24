package org.be.manager.application.repository;

import org.be.manager.entity.ProposalPayment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface ProposalPaymentRepository extends JpaRepository<ProposalPayment, UUID> {

    List<ProposalPayment> findByApplication_IdOrderByIdAsc(UUID applicationId);
}
