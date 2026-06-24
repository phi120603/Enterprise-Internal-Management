
package org.be.manager.application.repository;

import org.be.manager.entity.QC;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface QCRepository extends JpaRepository<QC, UUID> {
    boolean existsBySoftGrn_Id(UUID softGrnId);
    List<QC> findBySoftGrn_Id(UUID softGrnId);

    Optional<QC> findByApplicationId(UUID applicationId);
}
