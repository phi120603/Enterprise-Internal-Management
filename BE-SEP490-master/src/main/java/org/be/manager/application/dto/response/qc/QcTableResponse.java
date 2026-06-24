package org.be.manager.application.dto.response.qc;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class QcTableResponse {
    private List<QcTableDto> qcList;
    private QcTablePerms perms;
}
