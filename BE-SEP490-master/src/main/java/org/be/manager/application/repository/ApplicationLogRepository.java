package org.be.manager.application.repository;

import org.be.manager.entity.ApplicationLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;
@Repository
public interface ApplicationLogRepository extends JpaRepository<ApplicationLog, UUID> {
    List<ApplicationLog> findByApplicationLogActionAndUserId(String action, UUID userId);
}
