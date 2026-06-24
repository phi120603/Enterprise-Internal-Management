package org.be.manager.inventory.repository;

import org.be.manager.entity.SampleItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface SampleItemRepository extends JpaRepository<SampleItem, UUID> {
    Optional<SampleItem> findByItem_Id(UUID itemId);
}
