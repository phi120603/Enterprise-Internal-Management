package org.be.manager.inventory.service.impl.item;

import lombok.RequiredArgsConstructor;
import org.be.manager.application.repository.HardGrnRepository;
import org.be.manager.application.repository.ItemOutboundRepository;
import org.be.manager.entity.*;
import org.be.manager.entity.Record;
import org.be.manager.enums.*;
import org.be.manager.imagesCloudinary.service.impl.ImageService;
import org.be.manager.inventory.dto.request.item.UpdateItemRequest;
import org.be.manager.inventory.dto.request.item.CreateItemRequest;
import org.be.manager.inventory.dto.response.item.ItemDetailDto;
import org.be.manager.inventory.dto.response.item.ItemDto;
import org.be.manager.inventory.dto.response.item.ItemSelectionListsDto;
import org.be.manager.inventory.dto.response.item.ItemTableDto;
import org.be.manager.inventory.dto.response.WeightedAverageBackfillResponse;
import org.be.manager.inventory.repository.ItemRepository;
import org.be.manager.inventory.repository.WarehouseRepository;
import org.be.manager.exception.AppException;
import org.be.manager.inventory.exception.InventoryErrorCode;
import org.be.manager.inventory.service.interfaces.item.IItemDomainService;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.shared.dto.response.PageListResponse;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.time.Instant;
import java.time.LocalDateTime;
import java.time.ZoneOffset;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Collectors;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;

@Service
@RequiredArgsConstructor
public class ItemDomainService implements IItemDomainService {

    private static final DateTimeFormatter ISO = DateTimeFormatter.ISO_OFFSET_DATE_TIME;
    private static final Pattern SOFT_GRN_MARKER =
            Pattern.compile("(?i)^softgrn\\s+([0-9a-f\\-]{36})(?:\\b.*)?$");
    private static final ObjectMapper QC_NOTE_JSON = new ObjectMapper();

    private final ItemRepository itemRepository;
    private final HardGrnRepository hardGrnRepository;
    private final ItemOutboundRepository itemOutboundRepository;
    private final WarehouseRepository warehouseRepository;
    // private final SoftGrnRepository softGrnRepository;
    private final ImageService imageService;

    /**
     * Query params khớp FE {@code buildItemQuery}: page, pageSize, name, warehouseId,
     * itemCategory ({@code material}/{@code product} hoặc MATERIAL/PRODUCT), sortField, sortDirection.
     */
    @Transactional(readOnly = true)
    public PageListResponse<ItemTableDto> list(
            Integer page,
            Integer pageSize,
            String name,
            String warehouseId,
            String itemCategoryRaw,
            String sortField,
            String sortDirection,
            Boolean includeHidden) {

        List<Item> items =
                itemRepository.findAll().stream()
                        .filter(item -> Boolean.TRUE.equals(includeHidden) || isVisibleInInventory(item))
                        .collect(Collectors.toList());
        List<ItemTableDto> rawRows =
                items.stream().map(this::toRow).collect(Collectors.toList());

        // Group by SKU (fallback to code/name if SKU is empty) to sum quantities of the "same type of goods"
        Map<String, List<ItemTableDto>> grouped = rawRows.stream()
                .collect(Collectors.groupingBy(r -> {
                    String key = r.getSkuCode() != null ? r.getSkuCode().trim() : "";
                    if (key.isBlank()) {
                        key = r.getCode() != null ? r.getCode().trim() : "";
                    }
                    if (key.isBlank()) {
                        key = r.getName() != null ? r.getName().trim() : "UNNAMED";
                    }
                    return key.toLowerCase(Locale.ROOT);
                }));

        List<ItemTableDto> rows = new ArrayList<>();
        for (List<ItemTableDto> group : grouped.values()) {
            if (group.isEmpty()) continue;
            ItemTableDto first = group.get(0);
            if (group.size() == 1) {
                rows.add(first);
                continue;
            }

            int totalQty = 0;
            int totalSample = 0;
            String latestAt = first.getLastUpdatedAt();

            for (ItemTableDto r : group) {
                totalQty += r.getQuantity();
                totalSample += r.getSampleQuantity();
                if (r.getLastUpdatedAt() != null) {
                    if (latestAt == null || r.getLastUpdatedAt().compareTo(latestAt) > 0) {
                        latestAt = r.getLastUpdatedAt();
                    }
                }
            }

            // Create a merged row
            ItemTableDto merged = new ItemTableDto(
                    first.getId(),
                    first.getImageUrl(),
                    first.getCode(),
                    first.getName(),
                    first.getSkuCode(),
                    first.getActualDescription(),
                    totalQty,
                    totalSample,
                    first.getWeightedAverage(),
                    first.getWarehouse(),
                    first.getItemCategory(),
                    first.getItemStatus(),
                    latestAt
            );
            rows.add(merged);
        }

        rows = applyFilters(rows, name, warehouseId, itemCategoryRaw);

        // Chỉ hiển thị các mặt hàng có số lượng thực tế > 0.
        // rows = rows.stream()
        //         .filter(r -> r.getQuantity() > 0)
        //         .collect(Collectors.toList());

        rows = applySort(rows, sortField, sortDirection);
        long total = rows.size();
        List<ItemTableDto> pageSlice = applyPagination(rows, page, pageSize);
        return new PageListResponse<>(pageSlice, total);
    }

    /**
     * Chi tiết hàng kho (tổng tồn trên các dòng kho, kho hiển thị = kho có số lượng lớn nhất — giống danh sách).
     */
    public ItemDetailDto getItemDetail(UUID id) {
        return getItemDetail(id, null);
    }

    @Override
    @Transactional(readOnly = true)
    public ItemSelectionListsDto getSelectableItemLists() {
        return new ItemSelectionListsDto(
                listProductItemDetails(),
                listMaterialItemDetails());
    }

    @Override
    @Transactional(readOnly = true)
    public List<ItemTableDto> listProductItemDetails() {
        return listSelectableItemRows(ItemCategory.PRODUCT);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ItemTableDto> listMaterialItemDetails() {
        return listSelectableItemRows(ItemCategory.MATERIAL);
    }

    @Transactional(readOnly = true)
    public ItemDetailDto getItemDetail(UUID id, UUID warehouseId) {
        Item item =
                itemRepository
                        .findById(id)
                        .orElseThrow(
                                () ->
                                        new AppException(
                                            InventoryErrorCode.ITEM_NOT_FOUND, "Không tìm thấy hàng kho"));

        if (warehouseId != null) {
            Warehouse warehouse =
                    warehouseRepository
                            .findById(warehouseId)
                            .orElseThrow(
                                    () ->
                                                new AppException(
                                                    InventoryErrorCode.WAREHOUSE_NOT_FOUND, "Không tìm thấy kho"));
            return itemDetailForWarehouse(item, warehouse);
        }

        String imageUrl = imageService.getImageUrl(item.getId().toString(), ObjectType.ITEM);

        ItemTableDto row = toRow(item);
        ItemDetailVendorSources vendorSources = mapVendorSources(item);
        ItemDetailOutboundResponses outboundResponses = mapItemOutbound(item.getId());
        return new ItemDetailDto(
                row.getId(),
                imageUrl,
                row.getCode(),
                row.getName(),
                row.getSkuCode(),
                row.getActualDescription(),
                row.getQuantity(),
                row.getSampleQuantity(),
                row.getWeightedAverage(),
                row.getWarehouse(),
                row.getItemCategory(),
                row.getItemStatus(),
                row.getLastUpdatedAt(),
                vendorSources.normalSources,
                vendorSources.sampleSources,
                outboundResponses.normalResponses,
                outboundResponses.sampleResponses);
    }

    private List<ItemTableDto> listSelectableItemRows(ItemCategory itemCategory) {
        return itemRepository.findAll().stream()
                .map(this::toRow)
                .filter(item -> itemCategory.name().equals(normalizeCategory(item.getItemCategory())))
                .collect(Collectors.toList());
    }

    /**
    * Backfill cost baseline cho dữ liệu cũ chưa có cột bình quân gia quyền.
    * Nếu chưa có inbound history, hệ thống suy ra từ:
    * 1) weightedAverage đã có (nếu > 0), hoặc
    * 2) giá trung bình vendor source (nếu có), hoặc
     * 3) 0.0.
     */
    @Transactional
    public WeightedAverageBackfillResponse backfillWeightedAverage(boolean overwrite) {
        List<Item> items = itemRepository.findAll();
        int processed = 0;
        int updated = 0;
        int skipped = 0;

        for (Item item : items) {
            processed++;
            boolean alreadyInitialized =
                    item.getTotalInboundQty() != null
                            && item.getTotalInboundQty() > 0
                            && item.getTotalInboundValue() != null
                            && item.getTotalInboundValue() >= 0;
            if (!overwrite && alreadyInitialized) {
                skipped++;
                continue;
            }

            int currentQty = sumCurrentStockQty(item);
            double basisPrice = resolveBackfillBasisPrice(item);
            double inboundValue = currentQty > 0 ? currentQty * basisPrice : 0.0;

            item.setTotalInboundQty(currentQty);
            item.setTotalInboundValue(inboundValue);
            item.setWeightedAverage(basisPrice);
            itemRepository.save(item);
            updated++;
        }

        return new WeightedAverageBackfillResponse(processed, updated, skipped);
    }

    @Transactional
    public CreateUpdateResponse updateBasicInfo(UUID id, UpdateItemRequest request, MultipartFile file) {
        Item item =
                itemRepository
                        .findById(id)
                        .orElseThrow(
                                () ->
                                        new AppException(
                                            InventoryErrorCode.ITEM_NOT_FOUND, "Không tìm thấy hàng kho"));

        if (request != null) {
            if (request.getName() != null && !request.getName().isBlank()) {
                item.setItemName(request.getName().trim());
            }

            if (request.getCode() != null && !request.getCode().isBlank()) {
                String normalizedCode = request.getCode().trim();
                if (itemRepository.existsByItemCodeIgnoreCaseAndIdNot(normalizedCode, item.getId())) {
                    throw new AppException(InventoryErrorCode.ITEM_CODE_DUPLICATE, "Mã hàng đã tồn tại");
                }
                item.setItemCode(normalizedCode);
            }

            if (request.getSkuCode() != null && !request.getSkuCode().isBlank()) {
                String normalizedSku = request.getSkuCode().trim();
                if (itemRepository.existsBySkuCodeIgnoreCaseAndIdNot(normalizedSku, item.getId())) {
                    throw new AppException(InventoryErrorCode.ITEM_SKU_DUPLICATE, "SKU đã tồn tại");
                }
                item.setSkuCode(normalizedSku);
            }

            if (request.getActualDescription() != null) {
                item.setItemActualDescription(request.getActualDescription().trim());
            }
        }

        if (file != null && !file.isEmpty()) {
            imageService.updateImage(file, item.getId().toString(), ObjectType.ITEM);
        }

        item.setLastUpdate(LocalDateTime.now());
        itemRepository.save(item);
        return new CreateUpdateResponse(item.getId());
    }

    private ItemDetailVendorSources mapVendorSources(Item item) {
        List<ItemDetailDto.ItemVendorSourceDto> normalSources = new ArrayList<>();
        List<ItemDetailDto.ItemVendorSourceDto> sampleSources = new ArrayList<>();

        // 1. First, look at MaterialSubcontractorSource if explicitly defined
        List<MaterialSubcontractorSource> sources = item.getMaterialSubcontractorSources();
        if (sources != null && !sources.isEmpty()) {
            for (MaterialSubcontractorSource m : sources) {
                ItemDetailDto.ItemVendorRefDto vendorRef = resolveVendorRef(m);
                if (vendorRef != null) {
                    double price = m.getPrice() != null ? m.getPrice() : 0.0;
                    int importedQty = m.getImportedQuantity() != null ? m.getImportedQuantity() : 0;
                    String deliveryIso = toIso(m.getDeliveryDate());
                    ItemDetailDto.ItemVendorSourceDto row =
                            new ItemDetailDto.ItemVendorSourceDto(vendorRef, price, importedQty, deliveryIso);
                    if (hasSampleItem(m.getSampleItem())) {
                        sampleSources.add(row);
                    } else {
                        normalSources.add(row);
                    }
                }
            }
        }

        // 2. Fallback to Soft GRN import lines only when normal source rows are not seeded yet.
        // This avoids duplicate normal import history when both tables contain the same flow data.
        if (normalSources.isEmpty()) {
            List<org.be.manager.entity.SoftGrnImportLine> importLines = item.getSoftGrnImportLines();
            if (importLines != null && !importLines.isEmpty()) {
                for (org.be.manager.entity.SoftGrnImportLine line : importLines) {
                    SoftGrn sg = line.getSoftGrn();
                    if (sg == null || sg.getRecord() == null) continue;

                    boolean isApproved = hardGrnRepository.existsByQc_SoftGrn_IdAndApplication_ApplicationStatus(
                            sg.getId(), ApplicationStatus.APPROVED);
                    if (!isApproved) continue;

                    ItemDetailDto.ItemVendorRefDto vendorRef = resolveVendorRefFromRecord(sg.getRecord());
                    if (vendorRef == null) continue;

                    double price = line.getUnitPrice() != null ? line.getUnitPrice() : 0.0;
                    int importedQty = getPassedQuantityFromSoftGrn(sg, item);

                    String deliveryDate = toIso(sg.getApplication() != null ? sg.getApplication().getCreateAt() : null);
                    normalSources.add(new ItemDetailDto.ItemVendorSourceDto(vendorRef, price, importedQty, deliveryDate));
                }
            }
        }

        List<ItemDetailDto.ItemVendorSourceDto> dedupNormalSources = deduplicateVendorSources(normalSources);
        List<ItemDetailDto.ItemVendorSourceDto> dedupSampleSources = deduplicateVendorSources(sampleSources);

        // Sort by delivery date descending to show newest first
        dedupNormalSources.sort(
            Comparator.comparing(
                ItemDetailDto.ItemVendorSourceDto::getDeliveryDate,
                Comparator.nullsLast(String::compareTo))
                .reversed());
        dedupSampleSources.sort(
            Comparator.comparing(
                ItemDetailDto.ItemVendorSourceDto::getDeliveryDate,
                Comparator.nullsLast(String::compareTo))
                .reversed());
        return new ItemDetailVendorSources(dedupNormalSources, dedupSampleSources);
    }

    private ItemDetailDto.ItemVendorRefDto resolveVendorRefFromRecord(Record record) {
        Subcontractor subcontractor = record.getSubcontractor();
        if (subcontractor != null) {
            Party party = subcontractor.getParty();
            if (party != null) {
                return new ItemDetailDto.ItemVendorRefDto(
                        party.getId() != null ? party.getId().toString() : "",
                        nvl(party.getPartyName()),
                        "SUBCONTRACTOR");
            }
            return new ItemDetailDto.ItemVendorRefDto(
                    subcontractor.getId() != null ? subcontractor.getId().toString() : "",
                    nvl(subcontractor.getSubcontractorName()),
                    "SUBCONTRACTOR");
        }
        Supplier supplier = record.getSupplier();
        if (supplier != null) {
            Party party = supplier.getParty();
            if (party != null) {
                return new ItemDetailDto.ItemVendorRefDto(
                        party.getId() != null ? party.getId().toString() : "",
                        nvl(party.getPartyName()),
                        "SUPPLIER");
            }
            return new ItemDetailDto.ItemVendorRefDto(
                    supplier.getId() != null ? supplier.getId().toString() : "",
                    nvl(supplier.getSupplierName()),
                    "SUPPLIER");
        }
        return null;
    }

    private ItemDetailDto.ItemVendorRefDto resolveVendorRef(MaterialSubcontractorSource m) {
        if (m.getParty() != null) {
            Party p = m.getParty();
            String type =
                    p.getPartyType() == PartyType.SUPPLIER ? "SUPPLIER" : "SUBCONTRACTOR";
            return new ItemDetailDto.ItemVendorRefDto(
                    p.getId() != null ? p.getId().toString() : "",
                    nvl(p.getPartyName()),
                    type);
        }
        if (m.getSubcontractor() != null) {
            Subcontractor s = m.getSubcontractor();
            return new ItemDetailDto.ItemVendorRefDto(
                    s.getId() != null ? s.getId().toString() : "",
                    nvl(s.getSubcontractorName()),
                    "SUBCONTRACTOR");
        }
        if (m.getSupplier() != null) {
            Supplier s = m.getSupplier();
            return new ItemDetailDto.ItemVendorRefDto(
                    s.getId() != null ? s.getId().toString() : "",
                    nvl(s.getSupplierName()),
                    "SUPPLIER");
        }
        return null;
    }

    private ItemDetailOutboundResponses mapItemOutbound(UUID itemId) {
        if (itemId == null) {
            return new ItemDetailOutboundResponses(List.of(), List.of());
        }

        List<ItemOutbound> outboundRecords = itemOutboundRepository.findByItem_Id(itemId);
        if (outboundRecords == null || outboundRecords.isEmpty()) {
            return new ItemDetailOutboundResponses(List.of(), List.of());
        }

        List<ItemDetailDto.ItemOutboundDto> normalResponses = new ArrayList<>();
        List<ItemDetailDto.ItemOutboundDto> sampleResponses = new ArrayList<>();
        for (ItemOutbound record : outboundRecords) {
            OutboundNote note = record.getOutboundNote();
            if (note == null) continue;

            Application application = note.getApplication();
            if (application == null) continue;

            String createAt = toIso(application.getCreateAt());
            int exportedQty = record.getExportedQuantity() != null ? record.getExportedQuantity() : 0;

            ItemDetailDto.ItemOutboundNoteDto outboundNote = new ItemDetailDto.ItemOutboundNoteDto(
                    note.getId(),
                    application.getTitle()
            );

            ItemDetailDto.ItemOutboundDto row = new ItemDetailDto.ItemOutboundDto(
                    outboundNote,
                    exportedQty,
                    createAt
            );
            if (hasSampleItem(record.getSampleItem())) {
                sampleResponses.add(row);
            } else {
                normalResponses.add(row);
            }
        }

        return new ItemDetailOutboundResponses(normalResponses, sampleResponses);
    }

    private ItemTableDto toRow(Item item) {
        int qty = item.getQuantity() != null ? item.getQuantity() : 0;

        int reserved = 0;
        if (item.getSampleItem() != null && item.getSampleItem().getQuantity() != null) {
            reserved = item.getSampleItem().getQuantity();
        }

        Warehouse wh = item.getWarehouse();
        String whId = wh != null && wh.getId() != null ? wh.getId().toString() : "";
        String whName =
                wh != null && wh.getWarehouseName() != null ? wh.getWarehouseName() : "";

        java.time.LocalDateTime maxDate = item.getLastUpdate();
        String lastAt = toIso(maxDate);

        ItemStatus st = item.getItemStatus();
        String statusStr = st != null ? st.name() : ItemStatus.ACTIVE.name();

        String imageUrl = imageService.getImageUrl(item.getId().toString(), ObjectType.ITEM);

        return new ItemTableDto(
                item.getId(),
                imageUrl,
                nvl(item.getItemCode()),
                nvl(item.getItemName()),
                nvl(item.getSkuCode()),
                item.getItemActualDescription(),
                qty,
                reserved,
                item.getWeightedAverage() != null ? item.getWeightedAverage() : 0.0,
                new ItemTableDto.ItemWarehouseDto(whId, whName),
                toDtoCategory(item.getItemCategory()),
                statusStr,
                lastAt);
    }

    /**
     * Detail for a single item within a warehouse scope (used by {@code WarehouseDetailDto.items}).
     */
    public ItemDetailDto itemDetailForWarehouse(Item item, Warehouse warehouse) {
        if (item == null || warehouse == null || warehouse.getId() == null) {
            throw new IllegalArgumentException("item và warehouse không hợp lệ");
        }
        if (item.getWarehouse() == null
            || item.getWarehouse().getId() == null
            || !warehouse.getId().equals(item.getWarehouse().getId())) {
            throw new AppException(InventoryErrorCode.ITEM_WRONG_WAREHOUSE, "Item không thuộc kho được yêu cầu");
        }

        int qty = item.getQuantity() != null ? item.getQuantity() : 0;
        int reserved = 0;
        if (item.getSampleItem() != null && item.getSampleItem().getQuantity() != null) {
            reserved = item.getSampleItem().getQuantity();
        }
        java.time.LocalDateTime latestUpdate = item.getLastUpdate();
        String lastAt = toIso(latestUpdate);

        String whId = warehouse.getId().toString();
        String whName =
                warehouse.getWarehouseName() != null ? warehouse.getWarehouseName() : "";

        ItemStatus st = item.getItemStatus();
        String statusStr = st != null ? st.name() : ItemStatus.ACTIVE.name();
        ItemDetailVendorSources vendorSources = mapVendorSources(item);
        ItemDetailOutboundResponses outboundResponses = mapItemOutbound(item.getId());

        String imageUrl = imageService.getImageUrl(item.getId().toString(), ObjectType.ITEM);

        return new ItemDetailDto(
                item.getId(),
                imageUrl,
                nvl(item.getItemCode()),
                nvl(item.getItemName()),
                nvl(item.getSkuCode()),
                item.getItemActualDescription(),
                qty,
                reserved,
                item.getWeightedAverage() != null ? item.getWeightedAverage() : 0.0,
                new ItemTableDto.ItemWarehouseDto(whId, whName),
                toDtoCategory(item.getItemCategory()),
                statusStr,
                lastAt,
                vendorSources.normalSources,
                vendorSources.sampleSources,
                outboundResponses.normalResponses,
                outboundResponses.sampleResponses);
    }

    private static boolean hasSampleItem(SampleItem sampleItem) {
        return sampleItem != null && sampleItem.getId() != null;
    }

    private static List<ItemDetailDto.ItemVendorSourceDto> deduplicateVendorSources(
            List<ItemDetailDto.ItemVendorSourceDto> rows) {
        if (rows == null || rows.isEmpty()) {
            return new ArrayList<>();
        }
        Map<String, ItemDetailDto.ItemVendorSourceDto> dedup = new LinkedHashMap<>();
        for (ItemDetailDto.ItemVendorSourceDto row : rows) {
            if (row == null) {
                continue;
            }
            ItemDetailDto.ItemVendorRefDto vendor = row.getVendor();
            String vendorId = vendor != null && vendor.getVendorId() != null ? vendor.getVendorId().trim() : "";
            String vendorType = vendor != null && vendor.getVendorType() != null ? vendor.getVendorType().trim() : "";
            String vendorName = vendor != null && vendor.getVendorName() != null ? vendor.getVendorName().trim() : "";
            String deliveryDate = row.getDeliveryDate() != null ? row.getDeliveryDate().trim() : "";
            String key = String.join("|",
                    vendorId,
                    vendorType,
                    vendorName,
                    String.valueOf(row.getPrice()),
                    String.valueOf(row.getImportedQuantity()),
                    deliveryDate);
            dedup.putIfAbsent(key, row);
        }
        return new ArrayList<>(dedup.values());
    }

    private static final class ItemDetailVendorSources {
        private final List<ItemDetailDto.ItemVendorSourceDto> normalSources;
        private final List<ItemDetailDto.ItemVendorSourceDto> sampleSources;

        private ItemDetailVendorSources(
                List<ItemDetailDto.ItemVendorSourceDto> normalSources,
                List<ItemDetailDto.ItemVendorSourceDto> sampleSources) {
            this.normalSources = normalSources;
            this.sampleSources = sampleSources;
        }
    }

    private static final class ItemDetailOutboundResponses {
        private final List<ItemDetailDto.ItemOutboundDto> normalResponses;
        private final List<ItemDetailDto.ItemOutboundDto> sampleResponses;

        private ItemDetailOutboundResponses(
                List<ItemDetailDto.ItemOutboundDto> normalResponses,
                List<ItemDetailDto.ItemOutboundDto> sampleResponses) {
            this.normalResponses = normalResponses;
            this.sampleResponses = sampleResponses;
        }
    }

    // NOTE: createItem implementation is pending — original code is commented out (see ItemServiceImpl)
    @Override
    public ItemDto createItem(CreateItemRequest request, MultipartFile image) {
        throw new UnsupportedOperationException("createItem chưa được triển khai");
    }

    private static String nvl(String s) {
        return s != null ? s : "";
    }

    private static String toDtoCategory(ItemCategory c) {
        return c != null ? c.name() : ItemCategory.MATERIAL.name();
    }

    private static String toIso(Date d) {
        if (d == null) {
            return Instant.EPOCH.atOffset(ZoneOffset.UTC).format(ISO);
        }
        return Instant.ofEpochMilli(d.getTime()).atOffset(ZoneOffset.UTC).format(ISO);
    }

    private static String normalizeCategory(String itemCategory) {
        if (itemCategory == null) {
            return null;
        }
        return itemCategory.trim().toUpperCase(Locale.ROOT);
    }

    private static String toIso(java.time.LocalDateTime d) {
        if (d == null) {
            return Instant.EPOCH.atOffset(ZoneOffset.UTC).format(ISO);
        }
        return d.atOffset(ZoneOffset.UTC).format(ISO);
    }

    private static int sumCurrentStockQty(Item item) {
        int qty = item.getQuantity() != null ? item.getQuantity() : 0;
        return Math.max(0, qty);
    }

    private static double resolveBackfillBasisPrice(Item item) {
        if (item.getWeightedAverage() != null && item.getWeightedAverage() > 0) {
            return item.getWeightedAverage();
        }
        List<MaterialSubcontractorSource> sources = item.getMaterialSubcontractorSources();
        if (sources == null || sources.isEmpty()) {
            return 0.0;
        }
        double sum = 0.0;
        int count = 0;
        for (MaterialSubcontractorSource source : sources) {
            if (source == null || source.getPrice() == null || source.getPrice() <= 0) {
                continue;
            }
            sum += source.getPrice();
            count++;
        }
        return count > 0 ? (sum / count) : 0.0;
    }

    /**
     * Item sinh ra từ Soft GRN (marker: {@code SoftGRN <uuid>}) chỉ được hiện trên màn kho
     * khi đã có Hard GRN được BOD duyệt cho đúng Soft GRN đó.
     */
    private boolean isVisibleInInventory(Item item) {
        String marker = item.getItemDescription();
        if (marker == null || marker.isBlank()) {
            return true;
        }
        String normalized = marker.trim();
        Matcher m = SOFT_GRN_MARKER.matcher(normalized);
        if (!m.matches()) {
            return !normalized.toLowerCase(Locale.ROOT).startsWith("softgrn");
        }
        try {
            UUID softGrnId = UUID.fromString(m.group(1));
            return hardGrnRepository.existsByQc_SoftGrn_IdAndApplication_ApplicationStatus(
                    softGrnId, ApplicationStatus.APPROVED);
        } catch (IllegalArgumentException ex) {
            return false;
        }
    }

    // private Integer resolveApprovedPassedQuantity(Item item) {
    //     if (item.getId() == null) {
    //         return null;
    //     }
    //     List<HardGrn> approvedHardGrns =
    //             hardGrnRepository.findApprovedHardGrnsByItemId(item.getId().toString());

    //     if (approvedHardGrns.isEmpty()) {
    //         // Fallback: check by softGrnId in description if no direct itemId matches found in notes
    //         UUID softGrnId = extractSoftGrnId(item.getItemDescription());
    //         if (softGrnId != null) {
    //             approvedHardGrns =
    //                     hardGrnRepository.findByQc_SoftGrn_IdAndApplication_ApplicationStatus(
    //                             softGrnId, ApplicationStatus.APPROVED);
    //         }
    //     }

    //     if (approvedHardGrns.isEmpty()) {
    //         return null;
    //     }

    //     int sumPassed = 0;
    //     boolean matchedAny = false;

    //     for (HardGrn hg : approvedHardGrns) {
    //         if (hg.getQc() == null || hg.getQc().getItems() == null) {
    //             continue;
    //         }
    //         for (QCItem qcItem : hg.getQc().getItems()) {
    //             if (qcItem == null) {
    //                 continue;
    //             }
    //             JsonNode root = parseQcNote(qcItem.getNote());
    //             if (root == null || root.isMissingNode()) {
    //                 continue;
    //             }
    //             if (!matchesItem(root, item)) {
    //                 continue;
    //             }
    //             int pass = pickInt(root, "pass", "passedQuantity");
    //             sumPassed += Math.max(pass, 0);
    //             matchedAny = true;
    //         }
    //     }
    //     return matchedAny ? sumPassed : null;
    // }

    private int getPassedQuantityFromSoftGrn(SoftGrn sg, Item item) {
        if (sg == null || item == null) {
            return 0;
        }

        List<HardGrn> approvedHardGrns =
                hardGrnRepository.findByQc_SoftGrn_IdAndApplication_ApplicationStatus(
                        sg.getId(), ApplicationStatus.APPROVED);

        int sumPassed = 0;
        for (HardGrn hg : approvedHardGrns) {
            if (hg.getQc() == null || hg.getQc().getItems() == null) {
                continue;
            }
            for (QCItem qcItem : hg.getQc().getItems()) {
                if (qcItem == null) {
                    continue;
                }
                JsonNode root = parseQcNote(qcItem.getNote());
                if (root == null || root.isMissingNode()) {
                    continue;
                }
                if (!matchesItem(root, item)) {
                    continue;
                }
                int pass = pickInt(root, "pass", "passedQuantity");
                sumPassed += Math.max(pass, 0);
            }
        }
        return sumPassed;
    }

    // private static UUID extractSoftGrnId(String marker) {
    //     if (marker == null || marker.isBlank()) {
    //         return null;
    //     }
    //     Matcher m = SOFT_GRN_MARKER.matcher(marker.trim());
    //     if (!m.matches()) {
    //         return null;
    //     }
    //     try {
    //         return UUID.fromString(m.group(1));
    //     } catch (IllegalArgumentException ex) {
    //         return null;
    //     }
    // }

    private static JsonNode parseQcNote(String note) {
        if (note == null || note.isBlank()) {
            return null;
        }
        String trimmed = note.trim();
        if (!trimmed.startsWith("{")) {
            return null;
        }
        try {
            return QC_NOTE_JSON.readTree(trimmed);
        } catch (Exception ex) {
            return null;
        }
    }

    private static boolean matchesItem(JsonNode root, Item item) {
        String iid = pickText(root, "iid", "itemId");
        if (!iid.isBlank() && item.getId() != null) {
            return item.getId().toString().equalsIgnoreCase(iid.trim());
        }
        String code = pickText(root, "code");
        if (!code.isBlank() && item.getItemCode() != null) {
            return item.getItemCode().equalsIgnoreCase(code.trim());
        }
        return false;
    }

    private static int pickInt(JsonNode root, String... keys) {
        for (String key : keys) {
            JsonNode node = root.path(key);
            if (!node.isMissingNode() && !node.isNull()) {
                return node.asInt(0);
            }
        }
        return 0;
    }

    private static String pickText(JsonNode root, String... keys) {
        for (String key : keys) {
            JsonNode node = root.path(key);
            if (!node.isMissingNode() && !node.isNull()) {
                String text = QC_NOTE_JSON.convertValue(node, String.class);
                if (text != null && !text.isBlank()) {
                    return text;
                }
            }
        }
        return "";
    }

    private List<ItemTableDto> applyFilters(
            List<ItemTableDto> rows,
            String name,
            String warehouseId,
            String itemCategoryRaw) {
        List<ItemTableDto> out = new ArrayList<>(rows);

        if (name != null && !name.isBlank()) {
            String q = name.trim().toLowerCase(Locale.ROOT);
            out =
                    out.stream()
                            .filter(
                                    r ->
                                            r.getName().toLowerCase(Locale.ROOT).contains(q)
                                                    || r.getCode()
                                                            .toLowerCase(Locale.ROOT)
                                                            .contains(q))
                            .collect(Collectors.toList());
        }

        if (warehouseId != null && !warehouseId.isBlank()) {
            String wid = warehouseId.trim();
            out =
                    out.stream()
                            .filter(
                                    r ->
                                            wid.equalsIgnoreCase(
                                                    r.getWarehouse().getWarehouseId()))
                            .collect(Collectors.toList());
        }

        if (itemCategoryRaw != null && !itemCategoryRaw.isBlank()) {
            ItemCategory dtoCat;
            try {
                dtoCat = ItemCategory.valueOf(itemCategoryRaw.trim().toUpperCase(Locale.ROOT));
            } catch (IllegalArgumentException ex) {
                dtoCat = null;
            }
            if (dtoCat == ItemCategory.MATERIAL || dtoCat == ItemCategory.PRODUCT) {
                final String f = dtoCat.name();
                out =
                        out.stream()
                                .filter(r -> f.equals(r.getItemCategory()))
                                .collect(Collectors.toList());
            }
        }

        return out;
    }

    private List<ItemTableDto> applySort(
            List<ItemTableDto> rows, String sortField, String sortDirection) {
        boolean desc = sortDirection != null && sortDirection.equalsIgnoreCase("desc");

        Comparator<ItemTableDto> cmp;
        String field =
                sortField != null && !sortField.isBlank()
                        ? sortField.trim().toLowerCase(Locale.ROOT)
                        : "name";

        switch (field) {
            case "quantity":
                cmp = Comparator.comparingInt(ItemTableDto::getQuantity);
                break;
            case "lastupdated":
            case "last_updated_at":
                cmp = Comparator.comparing(
                        ItemTableDto::getLastUpdatedAt,
                        Comparator.nullsLast(Comparator.naturalOrder()));
                break;
            default:
                cmp = Comparator.comparing(
                        ItemTableDto::getName,
                        Comparator.nullsLast(String.CASE_INSENSITIVE_ORDER));
                break;
        }

        if (desc) {
            cmp = cmp.reversed();
        }
        return rows.stream().sorted(cmp).collect(Collectors.toList());
    }

    private static List<ItemTableDto> applyPagination(
            List<ItemTableDto> rows, Integer page, Integer pageSize) {
        if (page == null || pageSize == null || page < 1 || pageSize < 1) {
            return rows;
        }
        int from = (page - 1) * pageSize;
        if (from >= rows.size()) {
            return List.of();
        }
        int to = Math.min(from + pageSize, rows.size());
        return new ArrayList<>(rows.subList(from, to));
    }
}
