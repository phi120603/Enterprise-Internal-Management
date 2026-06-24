
package org.be.manager.application.repository;

import org.be.manager.entity.Application;
import org.be.manager.enums.ApplicationType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface ApplicationRepository extends JpaRepository<Application, UUID> {
    boolean existsByTitleAndApplicationType(String title, ApplicationType applicationType);
    @Query("""
    SELECT DISTINCT a FROM Application a
    LEFT JOIN FETCH a.user
    LEFT JOIN FETCH a.approvals ap
    LEFT JOIN FETCH ap.user
    """)
    List<Application> findAllWithDetail();


}
