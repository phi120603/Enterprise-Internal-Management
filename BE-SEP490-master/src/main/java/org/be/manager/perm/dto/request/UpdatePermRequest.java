package org.be.manager.perm.dto.request;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UpdatePermRequest {
    private String description;
    private List<UpdatePermItemDto> permList;
}
