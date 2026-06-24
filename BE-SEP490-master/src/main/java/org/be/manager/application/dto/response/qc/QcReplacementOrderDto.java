package org.be.manager.application.dto.response.qc;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class QcReplacementOrderDto {
    private String replacementOrderId;
    private String replacementOrderTitle;
}
