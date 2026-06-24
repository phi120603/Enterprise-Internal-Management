package org.be.manager.inventory.service.interfaces.item;

import org.be.manager.entity.Item;
import org.be.manager.entity.Warehouse;
import org.be.manager.inventory.dto.request.item.UpdateItemRequest;
import org.be.manager.inventory.dto.request.item.CreateItemRequest;
import org.be.manager.inventory.dto.response.item.ItemDetailDto;
import org.be.manager.inventory.dto.response.item.ItemDto;
import org.be.manager.inventory.dto.response.item.ItemSelectionListsDto;
import org.be.manager.inventory.dto.response.item.ItemTableDto;
import org.be.manager.inventory.dto.response.WeightedAverageBackfillResponse;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.shared.dto.response.PageListResponse;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.UUID;

public interface IItemDomainService {

    PageListResponse<ItemTableDto> list(
            Integer page,
            Integer pageSize,
            String name,
            String warehouseId,
            String itemCategoryRaw,
            String sortField,
            String sortDirection,
            Boolean includeHidden);

    ItemDetailDto getItemDetail(UUID id);

    ItemDetailDto getItemDetail(UUID id, UUID warehouseId);

    ItemSelectionListsDto getSelectableItemLists();

    List<ItemTableDto> listProductItemDetails();

    List<ItemTableDto> listMaterialItemDetails();

    WeightedAverageBackfillResponse backfillWeightedAverage(boolean overwrite);

    CreateUpdateResponse updateBasicInfo(UUID id, UpdateItemRequest request, MultipartFile file);

    ItemDetailDto itemDetailForWarehouse(Item item, Warehouse warehouse);

    // NOTE: createItem implementation is pending — original code is commented out in ItemServiceImpl
    ItemDto createItem(CreateItemRequest request, MultipartFile image);
}
