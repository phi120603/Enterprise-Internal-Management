package org.be.manager.application.service.interfaces.record;

import org.be.manager.application.dto.request.record.CreateRecordRequest;
import org.be.manager.application.dto.response.record.RecordDetailDto;
import org.be.manager.application.dto.response.record.RecordSummaryDto;
import org.be.manager.application.dto.response.record.RecordTableDto;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.UUID;

public interface IRecordDomainService {
    List<RecordTableDto> listRecords();

    List<RecordSummaryDto> getRecordSummariesForSoftGrnCreate();

    RecordDetailDto getRecordById(UUID id);

    RecordDetailDto viewDetailRecordByApplicationId(UUID id);

    CreateUpdateResponse createRecord(CreateRecordRequest request, MultipartFile file);

    CreateUpdateResponse approve(UUID id, String comment);

    CreateUpdateResponse reject(UUID id, String comment);
}
