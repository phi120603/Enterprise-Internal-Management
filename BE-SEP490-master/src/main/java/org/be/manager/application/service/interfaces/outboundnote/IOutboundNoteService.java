package org.be.manager.application.service.interfaces.outboundnote;

import org.be.manager.application.dto.request.outboundnote.CreateOutboundNoteRequest;
import org.be.manager.application.dto.request.outboundnote.UpdateOutboundNoteRequest;
import org.be.manager.application.dto.response.outboundnote.OutboundNoteCreateContextResponse;
import org.be.manager.application.dto.response.outboundnote.OutboundNoteDetailResponse;
import org.be.manager.application.dto.response.outboundnote.OutboundNoteTableResponse;
import org.be.manager.application.dto.response.qc.QcDetailResponse;
import org.be.manager.application.dto.response.hardgrn.HardGrnDetailResponse;
import org.be.manager.application.dto.response.outboundnote.OutboundNoteUpdateContextResponse;
import org.be.manager.entity.Application;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchDetailResponse;
import org.be.manager.shared.dto.response.CreateUpdateResponse;

import java.util.UUID;

public interface IOutboundNoteService {
    OutboundNoteTableResponse listAll(String titleFilter);

    OutboundNoteDetailResponse getById(UUID id);

    OutboundNoteDetailResponse viewDetailByApplicationId(UUID id);

    OutboundNoteCreateContextResponse getOutboundNoteCreateContext();

    OutboundNoteUpdateContextResponse getOutboundNoteUpdateContext(UUID id);

    CreateUpdateResponse create(CreateOutboundNoteRequest request);

    CreateUpdateResponse update(UUID id, UpdateOutboundNoteRequest request);

    void updateStockOnApproval(Application application);

    CreateUpdateResponse approve(java.util.UUID id, String comment);

    CreateUpdateResponse reject(java.util.UUID id, String comment);

    HardGrnDetailResponse getHardGrnDetailForCreate(UUID id);

    HardGrnDetailResponse getHardGrnDetailForUpdate(UUID id);

    TechnicalSketchDetailResponse getSketchDetailForCreate(UUID id);

    TechnicalSketchDetailResponse getSketchDetailForUpdate(UUID id);

    QcDetailResponse getQcDetailForOutboundNote(UUID qcId);

    OutboundNoteDetailResponse buildDetailResponse(UUID id);
}
