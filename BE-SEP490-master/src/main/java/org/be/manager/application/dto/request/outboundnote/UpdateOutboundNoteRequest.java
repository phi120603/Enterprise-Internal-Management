package org.be.manager.application.dto.request.outboundnote;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UpdateOutboundNoteRequest {

    @NotBlank
    private String title;

    private String note;

    @Valid
    @NotNull
    private List<OutboundNoteItemRequest> items;
}
