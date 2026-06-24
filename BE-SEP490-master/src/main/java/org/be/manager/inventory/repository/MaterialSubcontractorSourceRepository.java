package org.be.manager.inventory.repository;

import org.be.manager.entity.MaterialSubcontractorSource;
import org.be.manager.entity.Party;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface MaterialSubcontractorSourceRepository extends JpaRepository<MaterialSubcontractorSource, UUID> {
    List<MaterialSubcontractorSource> findByPartyIn(List<Party> parties);
    List<MaterialSubcontractorSource> findByParty_IdOrderByDeliveryDateDesc(UUID partyId);
}
