package org.be.manager.inventory.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class WeightedAverageBackfillResponse {
    private int processed;
    private int updated;
    private int skipped;
}
