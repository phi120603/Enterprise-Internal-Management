package org.be.manager.application.repository;

import org.be.manager.entity.QCItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface QCItemRepository extends JpaRepository<QCItem, UUID> {
    void deleteByQc_Id(UUID qcId);
}
