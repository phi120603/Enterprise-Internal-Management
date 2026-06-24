package org.be.manager.application.dto.request.softgrn;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

@NoArgsConstructor
@Getter
@Setter
public class UpdateSoftGrnRequest extends BaseSoftGrnRequest {

    @NotBlank private String title;

    @Valid private List<UpdateSoftGrnItemRequest> items;
}