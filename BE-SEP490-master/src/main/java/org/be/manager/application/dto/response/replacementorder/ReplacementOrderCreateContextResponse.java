package org.be.manager.application.dto.response.replacementorder;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.application.dto.response.softgrn.SoftGrnSummaryDto;

import java.util.List;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class ReplacementOrderCreateContextResponse {
    private List<SoftGrnSummaryDto> softGrnList;
}
