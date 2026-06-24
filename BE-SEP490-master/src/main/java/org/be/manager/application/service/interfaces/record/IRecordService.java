package org.be.manager.application.service.interfaces.record;

import org.be.manager.application.dto.request.record.CreateRecordRequest;
import org.be.manager.application.dto.response.outboundnote.OutboundNoteDetailResponse;
import org.be.manager.application.dto.response.record.RecordCreateContextResponse;
import org.be.manager.application.dto.response.record.RecordDetailResponse;
import org.be.manager.application.dto.response.record.RecordTableResponse;
import org.be.manager.bod.dto.response.vendor.VendorDetailResponse;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchDetailResponse;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.springframework.web.multipart.MultipartFile;

import java.util.UUID;

public interface IRecordService {
    RecordTableResponse listRecords();

    RecordDetailResponse getRecordById(UUID id);

    RecordDetailResponse viewDetailRecordByApplicationId(UUID id);

    RecordCreateContextResponse getRecordCreateContext();

    CreateUpdateResponse createRecord(CreateRecordRequest request, MultipartFile file);

    CreateUpdateResponse approve(UUID id, String comment);

    CreateUpdateResponse reject(UUID id, String comment);

    OutboundNoteDetailResponse getOutboundNoteDetailForCreate(UUID id);

    TechnicalSketchDetailResponse getSketchDetailForCreate(UUID id);

    VendorDetailResponse getVendorDetailForCreate(UUID id);
}
