package org.be.manager.application.dto.response.hardgrn;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class HardGrnSoftGrnDto {
    private UUID softGrnId;
    private String softGrnTitle;
    private HardGrnRecordDto record;
}
