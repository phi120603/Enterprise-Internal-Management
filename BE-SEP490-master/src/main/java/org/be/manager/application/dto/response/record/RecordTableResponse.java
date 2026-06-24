package org.be.manager.application.dto.response.record;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class RecordTableResponse {
    private List<RecordTableDto> recordList;
    private RecordTablePerms perms;
}
