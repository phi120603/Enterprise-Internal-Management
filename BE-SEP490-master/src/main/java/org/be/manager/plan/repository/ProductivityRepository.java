package org.be.manager.plan.repository;

import org.be.manager.entity.ProductivityConfig;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface ProductivityRepository extends JpaRepository<ProductivityConfig, UUID> {
}
