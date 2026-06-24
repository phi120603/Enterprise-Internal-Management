package org.be.manager.application.dto.request.outboundnote;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.enums.ItemCategory;

import java.util.List;
import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CreateOutboundNoteRequest {

    @NotBlank
    private String title;

    private String note;

    @NotNull
    private ItemCategory itemCategory;

    @Valid
    @NotNull
    private List<OutboundNoteItemRequest> items;

    private UUID hardGrnId;

    private UUID qcId;
}
