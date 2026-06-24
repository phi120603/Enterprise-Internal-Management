package org.be.manager.rad.dto.response.sketch;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.application.dto.response.application.ApprovalResponse;
import org.be.manager.shared.dto.response.UserResponse;
import org.be.manager.enums.SketchStatus;

import java.time.LocalDate;
import java.util.List;
import java.util.Set;
import java.util.UUID;

@AllArgsConstructor
@NoArgsConstructor
@Data
public class TechnicalSketchDetailDto {
    private UUID id;
    private String technicalSketchName;
    private String technicalSketchType;
    private String qualify;
    private String note;
    private SketchStatus sketchStatus;
    private Integer versionNo;
    private UUID draftId;
    private String draftName;
    private LocalDate createAt;
    private LocalDate updateAt;
    private UserResponse createBy;
    private Set<ApprovalResponse> approval;
    private UUID proposalId;
    private String imageUrl;
    private boolean isRecordCreated;
    private List<TechnicalSketchFabricResponse> fabricTechnicalSketches;
}
