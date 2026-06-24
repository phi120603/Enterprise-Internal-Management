package org.be.manager.inventory.repository;

import org.be.manager.entity.WarehouseTransaction;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface WarehouseTransactionRepository extends JpaRepository<WarehouseTransaction, UUID> {
}
