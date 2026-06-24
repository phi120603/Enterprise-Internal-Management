package org.be.manager.application.repository;

import org.be.manager.entity.Record;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface RecordRepository extends JpaRepository<Record, UUID> {

    @Query(
            """
                    SELECT DISTINCT r FROM Record r
                    JOIN FETCH r.application a
                    LEFT JOIN FETCH r.softGrns
                    LEFT JOIN FETCH a.user
                    LEFT JOIN FETCH a.approvals ap
                    LEFT JOIN FETCH ap.user
                    LEFT JOIN FETCH r.subcontractor
                    LEFT JOIN FETCH r.supplier
                    """)
    List<Record> findAllWithListDetails();

    @Query(
            """
                    SELECT DISTINCT r FROM Record r
                    JOIN FETCH r.application a
                    LEFT JOIN FETCH a.user
                    LEFT JOIN FETCH a.approvals ap
                    LEFT JOIN FETCH ap.user
                    LEFT JOIN FETCH r.subcontractor
                    LEFT JOIN FETCH r.supplier
                    LEFT JOIN FETCH r.technicalSketch
                    WHERE r.id = :id
                    """)
    Optional<Record> findDetailById(@Param("id") UUID id);

    @Query(
            """
                    SELECT DISTINCT r FROM Record r
                    JOIN FETCH r.application a
                    LEFT JOIN FETCH a.user
                    LEFT JOIN FETCH a.approvals ap
                    LEFT JOIN FETCH ap.user
                    LEFT JOIN FETCH r.subcontractor
                    LEFT JOIN FETCH r.supplier
                    LEFT JOIN FETCH r.technicalSketch
                    WHERE a.id = :id
                    """)
    Optional<Record> findDetailByApplicationId(@Param("id") UUID id);

        @Query(
                        """
                                        SELECT DISTINCT r FROM Record r
                                        JOIN FETCH r.application a
                                        LEFT JOIN FETCH a.user
                                        LEFT JOIN FETCH r.subcontractor sc
                                        LEFT JOIN FETCH r.supplier sup
                                        WHERE (sc.party.id = :partyId OR sup.party.id = :partyId)
                                        ORDER BY a.createAt DESC
                                        """)
        List<Record> findLinkedByVendorPartyId(@Param("partyId") UUID partyId);

    @Query("""
            SELECT r.outboundNote.id FROM Record r
            WHERE r.outboundNote IS NOT NULL
            """)
    List<UUID> findUsedOutboundNoteIds();

    boolean existsByOutboundNote_Id(UUID outboundNoteId);

    @Query("""
            SELECT COUNT(r) FROM Record r
            WHERE (
                (r.subcontractor IS NOT NULL AND (r.subcontractor.id = :partyId OR r.subcontractor.party.id = :partyId))
                OR (r.supplier IS NOT NULL AND (r.supplier.id = :partyId OR r.supplier.party.id = :partyId))
            )
            AND r.application.applicationStatus NOT IN (
                org.be.manager.enums.ApplicationStatus.APPROVED,
                org.be.manager.enums.ApplicationStatus.REJECTED,
                org.be.manager.enums.ApplicationStatus.CANCELLED,
                org.be.manager.enums.ApplicationStatus.COMPLETED
            )
            """)
    long countActiveRecordsByPartyId(@Param("partyId") UUID partyId);
}
