package org.be.manager.inventory.service.impl.warehouse;

import lombok.RequiredArgsConstructor;
import org.be.manager.application.repository.HardGrnRepository;
import org.be.manager.entity.Item;
import org.be.manager.entity.Users;
import org.be.manager.entity.Warehouse;
import org.be.manager.enums.ApplicationStatus;
import org.be.manager.enums.WarehouseStatus;
import org.be.manager.enums.WarehouseType;
import org.be.manager.inventory.dto.request.warehouse.CreateWarehouseRequest;
import org.be.manager.inventory.dto.request.warehouse.UpdateWarehouseRequest;
import org.be.manager.inventory.dto.response.item.ItemDetailDto;
import org.be.manager.inventory.dto.response.warehouse.WarehouseDetailDto;
import org.be.manager.inventory.dto.response.warehouse.WarehouseSummaryDto;
import org.be.manager.inventory.dto.response.warehouse.WarehouseTableDto;
import org.be.manager.inventory.repository.WarehouseRepository;
import org.be.manager.inventory.service.interfaces.item.IItemDomainService;
import org.be.manager.exception.AppException;
import org.be.manager.inventory.exception.InventoryErrorCode;
import org.be.manager.inventory.service.interfaces.warehouse.IWarehouseDomainService;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.shared.dto.response.PageListResponse;
import org.be.manager.util.AuthenticationUtil;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.ZoneOffset;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class WarehouseDomainService implements IWarehouseDomainService {

    private static final DateTimeFormatter ISO = DateTimeFormatter.ISO_OFFSET_DATE_TIME;
    private static final Pattern SOFT_GRN_MARKER =
            Pattern.compile("(?i)^softgrn\\s+([0-9a-f\\-]{36})(?:\\b.*)?$");

    private final WarehouseRepository warehouseRepository;
    private final IItemDomainService itemDomainService;
    private final HardGrnRepository hardGrnRepository;

    @Transactional(readOnly = true)
    public PageListResponse<WarehouseTableDto> listAll(
            String name,
            Integer page,
            Integer pageSize,
            String sortField,
            String sortDirection) {
        List<WarehouseTableDto> rows =
                warehouseRepository.findAll().stream()
                        .map(this::toTable)
                        .collect(Collectors.toList());

        if (name != null && !name.isBlank()) {
            String q = name.trim().toLowerCase(Locale.ROOT);
            rows =
                    rows.stream()
                            .filter(
                                    r ->
                                            r.getName().toLowerCase(Locale.ROOT).contains(q))
                            .collect(Collectors.toList());
        }

        rows = sortWarehouses(rows, sortField, sortDirection);
        long total = rows.size();
        List<WarehouseTableDto> pageSlice = paginate(rows, page, pageSize);
        return new PageListResponse<>(pageSlice, total);
    }

    @Transactional(readOnly = true)
    public WarehouseDetailDto getById(UUID id) {
        Warehouse w =
                warehouseRepository
                        .findById(id)
                        .orElseThrow(
                                () ->
                                        new AppException(
                                                InventoryErrorCode.WAREHOUSE_NOT_FOUND, "Không tìm thấy kho"));

        List<Item> itemsInWarehouse = findItemsForWarehouse(w);
        List<ItemDetailDto> itemDtos =
                itemsInWarehouse.stream()
                        .map(i -> itemDomainService.itemDetailForWarehouse(i, w))
                        .collect(Collectors.toList());

        WarehouseTableDto base = toTable(w);
        return new WarehouseDetailDto(
                base.getId(),
                base.getName(),
                base.getCreatedAt(),
                base.getDescription(),
                w.getWarehouseType(),
                itemDtos);
    }

    @Override
    @Transactional(readOnly = true)
    public List<WarehouseSummaryDto> getWarehouseSummaries() {
        return warehouseRepository.findAll().stream()
                .map(this::toSummary)
                .collect(Collectors.toList());
    }

    private List<Item> findItemsForWarehouse(Warehouse warehouse) {
        List<Item> items = warehouse.getItems() != null ? warehouse.getItems() : List.of();
        LinkedHashSet<Item> set = new LinkedHashSet<>();
        for (Item item : items) {
            if (item != null && !isSoftGrnItemAwaitingHardGrnApproval(item)) {
                set.add(item);
            }
        }
        return new ArrayList<>(set);
    }

    /**
     * Soft GRN lines are staged in warehouse stock immediately after soft import.
     * In warehouse detail API, only expose those lines after the corresponding Hard GRN is BOD-approved.
     */
    private boolean isSoftGrnItemAwaitingHardGrnApproval(Item item) {
        String marker = item.getItemDescription();
        if (marker == null || marker.isBlank()) {
            return false;
        }
        String normalized = marker.trim();
        Matcher m = SOFT_GRN_MARKER.matcher(normalized);
        if (!m.matches()) {
            return normalized.toLowerCase(Locale.ROOT).startsWith("softgrn");
        }
        try {
            UUID softGrnId = UUID.fromString(m.group(1));
            return !hardGrnRepository.existsByQc_SoftGrn_IdAndApplication_ApplicationStatus(
                    softGrnId, ApplicationStatus.APPROVED);
        } catch (IllegalArgumentException ex) {
            return true;
        }
    }

    @Transactional
    public CreateUpdateResponse create(CreateWarehouseRequest request) {
        String code = uniqueWarehouseCode(request.getName());
        Warehouse w = new Warehouse();
        w.setWarehouseCode(code);
        w.setWarehouseName(request.getName().trim());
        w.setWarehouseDescription(normalizeDescription(request.getDescription()));
        w.setCreateAt(new Date());
        w.setWarehouseType(WarehouseType.MATERIAL);
        w.setWarehouseStatus(WarehouseStatus.ACTIVE);
        Users u = AuthenticationUtil.getCurrentUser();
        if (u != null) {
            w.setUser(u);
        }
        Warehouse saved = warehouseRepository.save(w);
        return new CreateUpdateResponse(saved.getId());
    }

    @Transactional
    public CreateUpdateResponse update(UUID id, UpdateWarehouseRequest request) {
        Warehouse w =
                warehouseRepository
                        .findById(id)
                        .orElseThrow(
                                () ->
                                        new AppException(
                                                InventoryErrorCode.WAREHOUSE_NOT_FOUND, "Không tìm thấy kho"));
        w.setWarehouseName(request.getName().trim());
        w.setWarehouseDescription(normalizeDescription(request.getDescription()));
        warehouseRepository.save(w);
        return new CreateUpdateResponse(w.getId());
    }

    private String uniqueWarehouseCode(String nameHint) {
        String base =
                "WH-"
                        + Integer.toHexString(
                                Objects.hash(
                                        nameHint != null ? nameHint : UUID.randomUUID().toString()));
        String code = base;
        int i = 0;
        while (warehouseRepository.existsByWarehouseCode(code) && i < 100) {
            code = base + "-" + UUID.randomUUID().toString().substring(0, 6);
            i++;
        }
        if (warehouseRepository.existsByWarehouseCode(code)) {
            throw new AppException(
                    InventoryErrorCode.WAREHOUSE_CODE_GENERATE_FAILED, "Không tạo được mã kho duy nhất");
        }
        return code;
    }

    private WarehouseTableDto toTable(Warehouse w) {
        return new WarehouseTableDto(
                w.getId(),
                w.getWarehouseName() != null ? w.getWarehouseName() : "",
                toIso(w.getCreateAt()),
                normalizeDescription(w.getWarehouseDescription()),
                w.getWarehouseType());
    }

    private WarehouseSummaryDto toSummary(Warehouse warehouse) {
        return new WarehouseSummaryDto(
                warehouse.getId(),
                warehouse.getWarehouseName() != null ? warehouse.getWarehouseName() : "",
                warehouse.getWarehouseType());
    }

    private static String normalizeDescription(String value) {
        return value != null ? value.trim() : "";
    }

    private static String toIso(Date d) {
        if (d == null) {
            return Instant.EPOCH.atOffset(ZoneOffset.UTC).format(ISO);
        }
        return Instant.ofEpochMilli(d.getTime()).atOffset(ZoneOffset.UTC).format(ISO);
    }

    private List<WarehouseTableDto> sortWarehouses(
            List<WarehouseTableDto> rows, String sortField, String sortDirection) {
        boolean desc = sortDirection != null && sortDirection.equalsIgnoreCase("desc");
        Comparator<WarehouseTableDto> cmp =
                Comparator.comparing(
                        WarehouseTableDto::getName,
                        Comparator.nullsLast(String.CASE_INSENSITIVE_ORDER));
        if (sortField != null && sortField.toLowerCase(Locale.ROOT).contains("created")) {
            cmp =
                    Comparator.comparing(
                            WarehouseTableDto::getCreatedAt,
                            Comparator.nullsLast(Comparator.naturalOrder()));
        }
        if (desc) {
            cmp = cmp.reversed();
        }
        return rows.stream().sorted(cmp).collect(Collectors.toList());
    }

    private static List<WarehouseTableDto> paginate(
            List<WarehouseTableDto> rows, Integer page, Integer pageSize) {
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
