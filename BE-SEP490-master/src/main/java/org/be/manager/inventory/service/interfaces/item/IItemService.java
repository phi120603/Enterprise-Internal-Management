package org.be.manager.inventory.service.interfaces.item;

import org.be.manager.inventory.dto.request.item.UpdateItemRequest;
import org.be.manager.inventory.dto.response.WeightedAverageBackfillResponse;
import org.be.manager.inventory.dto.response.item.ItemDetailResponse;
import org.be.manager.inventory.dto.response.item.ItemTableResponse;
import org.be.manager.inventory.dto.response.item.ItemUpdateContextResponse;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.springframework.web.multipart.MultipartFile;

import java.util.UUID;

public interface IItemService {

    ItemTableResponse list(
            Integer page,
            Integer pageSize,
            String name,
            String warehouseId,
            String itemCategoryRaw,
            String sortField,
            String sortDirection,
            Boolean includeHidden);

    ItemDetailResponse getItemDetail(UUID id);

    ItemDetailResponse getItemDetail(UUID id, UUID warehouseId);

    WeightedAverageBackfillResponse backfillWeightedAverage(boolean overwrite);

    ItemUpdateContextResponse getItemUpdateContext(UUID id);

    CreateUpdateResponse updateBasicInfo(UUID id, UpdateItemRequest request, MultipartFile file);
}
