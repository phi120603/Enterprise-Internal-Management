package org.be.manager.application.dto.request.softgrn;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;
import java.util.UUID;

@NoArgsConstructor
@Getter
@Setter
public class CreateSoftGrnRequest extends BaseSoftGrnRequest {

    @NotBlank private String title;

    @NotNull private UUID recordId;

    @Valid private List<CreateSoftGrnItemRequest> items;
}