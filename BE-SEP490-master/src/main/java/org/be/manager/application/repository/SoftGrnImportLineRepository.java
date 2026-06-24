package org.be.manager.application.repository;

import org.be.manager.entity.SoftGrnImportLine;
import org.be.manager.enums.ApplicationStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Collection;
import java.util.List;
import java.util.UUID;

public interface SoftGrnImportLineRepository extends JpaRepository<SoftGrnImportLine, UUID> {
    List<SoftGrnImportLine> findBySoftGrn_IdOrderByIdAsc(UUID softGrnId);
    List<SoftGrnImportLine> findByItem_Id(UUID itemId);

    @Query(
            """
            select case when count(sil) > 0 then true else false end
            from SoftGrnImportLine sil
            join sil.softGrn sg
            join sg.application app
            where sil.skuCode is not null
              and trim(sil.skuCode) <> ''
              and lower(trim(sil.skuCode)) = lower(trim(:skuCode))
              and app.applicationStatus not in :releasedStatuses
              and (:excludeSoftGrnId is null or sg.id <> :excludeSoftGrnId)
            """)
    boolean existsReservedSkuInOtherFlows(
            @Param("skuCode") String skuCode,
            @Param("releasedStatuses") Collection<ApplicationStatus> releasedStatuses,
            @Param("excludeSoftGrnId") UUID excludeSoftGrnId);
}
