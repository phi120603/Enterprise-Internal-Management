package org.be.manager.rad.dto.response.draft;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.application.dto.response.application.ApprovalResponse;
import org.be.manager.shared.dto.response.UserResponse;
import org.be.manager.enums.DraftStatus;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchTableDto;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@AllArgsConstructor
@NoArgsConstructor
@Data
public class DraftDetailDto {
    private UUID id;
    private String draftName;
    private UUID drawingId;
    private String drawingName;
    private int versionNo;
    private LocalDate createAt;
    private LocalDate updateAt;
    private UserResponse createBy;
    private String draftDescription;
    private DraftStatus draftStatus;
    private List<TechnicalSketchTableDto> technicalSketches;
    private UUID proposalId;
    private String imageUrl;
    private List<ApprovalResponse> approval;
}
