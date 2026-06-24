package org.be.manager.bod.dto.response.vendor;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.shared.dto.response.UserResponse;
import org.be.manager.enums.ApplicationStatus;
import org.be.manager.enums.PartyType;
import org.be.manager.enums.RecordType;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class VendorDetailDto {
    private UUID id;
    private String name;
    private String status;
    private PartyType type;
    private String address;
    private String description;
    private String phone;
    private LocalDate createdAt;
    private List<VendorRecordDto> records;
    private List<VendorItemSourceDto> itemSources;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class VendorRecordDto {
        private UUID recordId;
        private String recordTitle;
        private String createdAt;
        private UserResponse createBy;
        private RecordType type;
        private ApplicationStatus applicationStatus;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class VendorItemSourceDto {
        private UUID itemId;
        private String imageUrl;
        private String itemCode;
        private String itemName;
        private String itemSkuCode;
        private double price;
        private int importedQuantity;
        private String deliveryDate;
    }
}
