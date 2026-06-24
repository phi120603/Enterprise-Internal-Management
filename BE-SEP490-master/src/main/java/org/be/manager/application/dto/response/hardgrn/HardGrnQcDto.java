package org.be.manager.application.dto.response.hardgrn;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class HardGrnQcDto {
    private UUID qcId;
    private String qcTitle;
    private HardGrnSoftGrnDto softGrn;
}
