package org.be.manager.inventory.service.impl.item;

import lombok.RequiredArgsConstructor;
import org.be.manager.inventory.dto.request.item.UpdateItemRequest;
import org.be.manager.inventory.dto.response.item.ItemDetailDto;
import org.be.manager.inventory.dto.response.item.ItemTableDto;
import org.be.manager.inventory.dto.response.WeightedAverageBackfillResponse;
import org.be.manager.inventory.dto.response.item.ItemDetailResponse;
import org.be.manager.inventory.dto.response.item.ItemTableResponse;
import org.be.manager.inventory.dto.response.item.ItemUpdateContextResponse;
import org.be.manager.inventory.service.interfaces.item.IItemDomainService;
import org.be.manager.inventory.service.interfaces.item.IItemPermService;
import org.be.manager.inventory.service.interfaces.item.IItemService;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.shared.dto.response.PageListResponse;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ItemService implements IItemService {

    private final IItemDomainService itemDomainService;
    private final IItemPermService itemPermService;

    @Override
    public ItemTableResponse list(
            Integer page,
            Integer pageSize,
            String name,
            String warehouseId,
            String itemCategoryRaw,
            String sortField,
            String sortDirection,
            Boolean includeHidden) {
        itemPermService.checkList();
        PageListResponse<ItemTableDto> pageData =
                itemDomainService.list(page, pageSize, name, warehouseId, itemCategoryRaw, sortField, sortDirection, includeHidden);
        return new ItemTableResponse(pageData, itemPermService.buildItemTablePerms());
    }

    @Override
    public ItemDetailResponse getItemDetail(UUID id) {
        itemPermService.checkGetDetail(id);
        ItemDetailDto item = itemDomainService.getItemDetail(id);
        return new ItemDetailResponse(item, itemPermService.buildItemDetailPerms(id));
    }

    @Override
    public ItemDetailResponse getItemDetail(UUID id, UUID warehouseId) {
        itemPermService.checkGetDetail(id);
        ItemDetailDto item = itemDomainService.getItemDetail(id, warehouseId);
        return new ItemDetailResponse(item, itemPermService.buildItemDetailPerms(id));
    }

    @Override
    public CreateUpdateResponse updateBasicInfo(UUID id, UpdateItemRequest request, MultipartFile file) {
        itemPermService.checkUpdateBasicInfo(id);
        return itemDomainService.updateBasicInfo(id, request, file);
    }

    @Override
    public ItemUpdateContextResponse getItemUpdateContext(UUID id) {
        itemPermService.checkUpdateBasicInfo(id);
        return new ItemUpdateContextResponse(itemDomainService.getItemDetail(id));
    }

    @Override
    public WeightedAverageBackfillResponse backfillWeightedAverage(boolean overwrite) {
        return itemDomainService.backfillWeightedAverage(overwrite);
    }
}
