package org.be.manager.application.dto.response.softgrn;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SoftGrnTableResponse {
    private List<SoftGrnTableDto> softGrnList;
    private SoftGrnTablePerms perms;
}
