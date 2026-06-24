package org.be.manager.application.repository;

import org.be.manager.entity.HardGrn;
import org.be.manager.enums.ApplicationStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface HardGrnRepository extends JpaRepository<HardGrn, UUID> {

    boolean existsByQc_Id(UUID qcId);

    boolean existsByQc_SoftGrn_IdAndApplication_ApplicationStatus(
            UUID softGrnId, ApplicationStatus status);

    Optional<HardGrn> findFirstByQc_SoftGrn_IdAndApplication_ApplicationStatusOrderByApplication_CreateAtDesc(
            UUID softGrnId, ApplicationStatus status);

    java.util.List<HardGrn> findByQc_SoftGrn_IdAndApplication_ApplicationStatus(
            UUID softGrnId, ApplicationStatus status);

    @org.springframework.data.jpa.repository.Query(
            "SELECT DISTINCT hg FROM HardGrn hg JOIN hg.qc qc JOIN qc.items qi "
                    + "WHERE hg.application.applicationStatus = 'APPROVED' "
                    + "AND qi.note LIKE %:itemId%")
    java.util.List<HardGrn> findApprovedHardGrnsByItemId(@org.springframework.data.repository.query.Param("itemId") String itemId);

    Optional<HardGrn> findByApplicationId(UUID applicationId);
}
