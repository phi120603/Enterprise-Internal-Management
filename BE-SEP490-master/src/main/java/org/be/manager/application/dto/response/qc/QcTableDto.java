package org.be.manager.application.dto.response.qc;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.application.dto.response.application.ApplicationDto;
import org.be.manager.shared.dto.response.UserResponse;

import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class QcTableDto {
    private UUID id;
    private String title;
    private String createdAt;
    private UserResponse createdBy;
    private ApplicationDto application;
    private QcSoftGrnDto softGrn;
    private QcReplacementOrderDto replacementOrder;
    private QcHardGrnDto hardGrn;
}
