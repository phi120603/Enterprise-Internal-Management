package org.be.manager.perm.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.perm.dto.response.perm.PermTablePerms;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PermTableResponse {
    private List<PermTableDto> permList;
    private PermTablePerms perms;
}
