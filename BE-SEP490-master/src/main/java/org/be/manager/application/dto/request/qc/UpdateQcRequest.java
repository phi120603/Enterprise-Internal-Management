package org.be.manager.application.dto.request.qc;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UpdateQcRequest {

    @NotBlank(message = "title không được để trống")
    private String title;

    @NotEmpty(message = "Danh sách dòng QC không được rỗng")
    @Valid
    private List<QcLineRequest> items;
}
