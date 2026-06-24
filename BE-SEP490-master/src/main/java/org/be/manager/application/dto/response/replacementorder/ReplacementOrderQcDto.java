package org.be.manager.application.dto.response.replacementorder;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ReplacementOrderQcDto {
    private UUID qcId;
    private String qcTitle;
    private ReplacementOrderSoftGrnDto softGrn;
}
