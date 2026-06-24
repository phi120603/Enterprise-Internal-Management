package org.be.manager.inventory.repository;

import org.be.manager.entity.Warehouse;
import org.be.manager.inventory.dto.response.material.MaterialDetailDto;
import org.be.manager.inventory.dto.response.material.MaterialDto;
import org.be.manager.inventory.dto.response.product.ProductDetailDto;
import org.be.manager.inventory.dto.response.product.ProductDto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository

public interface WarehouseRepository extends JpaRepository<Warehouse, UUID> {

    boolean existsByWarehouseCode(String warehouseCode);

    @Query("""
        select new org.be.manager.inventory.dto.response.material.MaterialDto(
                i.itemName, 
                    i.quantity,
                    i.itemStatus, 
                wt.createAt)
        from Warehouse w
        left join w.items i
        left join w.warehouseTransactions wt
         where w.warehouseName = "Material"
    """)
    List<MaterialDto> getAllMaterial();

    @Query("""
        select new org.be.manager.inventory.dto.response.product.ProductDto
            (i.itemName,
                 i.quantity, 
                     i.itemStatus,
                          wt.createAt)
        from Warehouse w
        left join w.items i
        left join w.warehouseTransactions wt 
        where  w.warehouseName ="product"
    """)
    List<ProductDto> getAllProducts();

    @Query("""
        select new org.be.manager.inventory.dto.response.product.ProductDetailDto(
            i.itemName, i.quantity, i.itemStatus, wt.createAt)
        from Warehouse w
        left join w.items i
        left join w.warehouseTransactions wt 
        where  w.warehouseName ="product"
        and i.id = :id
    """)
    ProductDetailDto getProductById(@Param("id") UUID id);

    @Query("""
        select new org.be.manager.inventory.dto.response.material.MaterialDetailDto(
            i.itemName, i.quantity, i.itemStatus, wt.createAt)
        from Warehouse w
        left join w.items i
        left join w.warehouseTransactions wt 
        where  w.warehouseName ="Material"
        and i.id = :id
            
    """)
    MaterialDetailDto getMaterialById(@Param("id") UUID id);
}
