package org.be.manager.application.dto.response.qc;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.application.dto.response.softgrn.SoftGrnItemDto;
import org.be.manager.application.dto.response.application.ApplicationDto;
import org.be.manager.shared.dto.response.UserResponse;

import java.util.List;
import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class QcDetailDto {
    private UUID id;
    private String title;
    private String createdAt;
    private UserResponse createdBy;
    private ApplicationDto application;
    private QcSoftGrnDto softGrn;
    private QcReplacementOrderDto replacementOrder;
    private QcHardGrnDto hardGrn;
    private List<SoftGrnItemDto> items;
}
