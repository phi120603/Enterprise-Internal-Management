package org.be.manager.application.repository;

import org.be.manager.entity.ItemOutbound;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface ItemOutboundRepository extends JpaRepository<ItemOutbound, UUID> {
    List<ItemOutbound> findByOutboundNote_Id(UUID outboundNoteId);
    List<ItemOutbound> findByItem_Id(UUID itemId);
}
