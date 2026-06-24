package org.be.manager.application.dto.response.softgrn;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SoftGrnReplacementOrderDto {
    private UUID replacementOrderId;
    private String replacementOrderTitle;
}
