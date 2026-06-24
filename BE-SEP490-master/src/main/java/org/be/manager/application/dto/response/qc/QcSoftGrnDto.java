package org.be.manager.application.dto.response.qc;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class QcSoftGrnDto {
    private String softGrnId;
    private String softGrnTitle;
    private QcRecordDto record;
}
