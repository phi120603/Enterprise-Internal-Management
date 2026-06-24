package org.be.manager.application.repository;

import org.be.manager.entity.SoftGrn;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface SoftGrnRepository extends JpaRepository<SoftGrn, UUID> {
    Optional<SoftGrn> findByApplicationId(UUID applicationId);
    java.util.List<SoftGrn> findByRecord_IdOrderByApplication_CreateAtAsc(UUID recordId);
    boolean existsByReplacementOrder_Id(UUID replacementOrderId);
}
