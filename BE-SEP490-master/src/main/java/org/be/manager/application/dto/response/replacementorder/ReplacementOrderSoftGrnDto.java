package org.be.manager.application.dto.response.replacementorder;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ReplacementOrderSoftGrnDto {
    private UUID softGrnId;
    private String softGrnTitle;
    private ReplacementOrderRecordDto record;
}
