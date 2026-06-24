package org.be.manager.application.service.interfaces.outboundnote;

import org.be.manager.application.dto.request.outboundnote.CreateOutboundNoteRequest;
import org.be.manager.application.dto.request.outboundnote.UpdateOutboundNoteRequest;
import org.be.manager.application.dto.response.outboundnote.OutboundNoteDetailDto;
import org.be.manager.application.dto.response.outboundnote.OutboundNoteTableDto;
import org.be.manager.entity.Application;
import org.be.manager.enums.ItemCategory;
import org.be.manager.shared.dto.response.CreateUpdateResponse;

import java.util.List;
import java.util.UUID;

public interface IOutboundNoteDomainService {
    List<OutboundNoteTableDto> listAll(String titleFilter);

    OutboundNoteDetailDto getById(UUID id);

    OutboundNoteDetailDto viewDetailByApplicationId(UUID id);

    ItemCategory parseItemCategory(String raw);

    void checkUpdate(UUID id);

    CreateUpdateResponse create(CreateOutboundNoteRequest request);

    CreateUpdateResponse update(UUID id, UpdateOutboundNoteRequest request);

    void updateStockOnApproval(Application application);

    CreateUpdateResponse approve(UUID id, String comment);

    CreateUpdateResponse reject(UUID id, String comment);
}
