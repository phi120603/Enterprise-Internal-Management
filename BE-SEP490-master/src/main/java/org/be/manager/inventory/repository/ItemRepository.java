package org.be.manager.inventory.repository;

import org.be.manager.entity.Item;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface ItemRepository extends JpaRepository<Item, UUID> {
    boolean existsByItemCode(String itemCode);
    boolean existsBySkuCode(String skuCode);
        boolean existsByItemCodeIgnoreCaseAndIdNot(String itemCode, UUID id);
        boolean existsBySkuCodeIgnoreCaseAndIdNot(String skuCode, UUID id);
    Optional<Item> findFirstBySkuCodeIgnoreCase(String skuCode);
    Optional<Item> findFirstByItemCodeIgnoreCase(String itemCode);
    boolean existsByItemCategory(org.be.manager.enums.ItemCategory itemCategory);

    @Query(
            """
            select i
            from Item i
            where lower(i.skuCode) = lower(:skuCode)
              and (i.itemDescription is null or lower(i.itemDescription) not like lower(concat(:itemDescriptionPrefix, '%')))
            order by i.id asc
            """)
    List<Item> findNonSoftGrnBySku(
            @Param("skuCode") String skuCode,
            @Param("itemDescriptionPrefix") String itemDescriptionPrefix);

    @Query(
            """
            select i
            from Item i
            where lower(i.itemCode) = lower(:itemCode)
              and (i.itemDescription is null or lower(i.itemDescription) not like lower(concat(:itemDescriptionPrefix, '%')))
            order by i.id asc
            """)
    List<Item> findNonSoftGrnByItemCode(
            @Param("itemCode") String itemCode,
            @Param("itemDescriptionPrefix") String itemDescriptionPrefix);

    /** Các dòng nhập Soft GRN được gắn bằng {@code Item.itemDescription = "SoftGRN " + softGrnId}. */
    List<Item> findByItemDescriptionOrderByIdAsc(String itemDescription);

    List<Item> findByItemDescriptionStartingWithOrderByIdAsc(String itemDescriptionPrefix);
}
