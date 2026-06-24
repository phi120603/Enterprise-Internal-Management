package org.be.manager.rad.dto.response.drawing;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.shared.dto.response.UserResponse;
import org.be.manager.rad.dto.response.draft.DraftTableDto;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@AllArgsConstructor
@NoArgsConstructor
@Data
public class DrawingDetailDto {
    private UUID id;
    private String drawingName;
    private String drawingCode;
    private LocalDate createAt;
    private LocalDate updateAt;
    private UserResponse createBy;
    private UUID planId;
    private String planName;
    private List<DraftTableDto> drafts;
}
