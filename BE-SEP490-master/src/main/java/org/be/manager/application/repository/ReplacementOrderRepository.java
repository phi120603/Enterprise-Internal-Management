package org.be.manager.application.repository;

import org.be.manager.entity.ReplacementOrder;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface ReplacementOrderRepository extends JpaRepository<ReplacementOrder, UUID> {

    boolean existsByQc_Id(UUID qcId);

    Optional<ReplacementOrder> findByApplicationId(UUID applicationId);

    @org.springframework.data.jpa.repository.Query("SELECT r FROM ReplacementOrder r WHERE NOT EXISTS (SELECT s FROM SoftGrn s WHERE s.replacementOrder = r)")
    java.util.List<ReplacementOrder> findUnusedReplacementOrders();
}
