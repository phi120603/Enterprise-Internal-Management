package org.be.manager.application.dto.request.qc;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CreateQcRequest {

    @NotBlank(message = "title không được để trống")
    private String title;

    @NotNull(message = "softGrnId là bắt buộc")
    private UUID softGrnId;

    @NotEmpty(message = "Danh sách dòng QC không được rỗng")
    @Valid
    private List<QcLineRequest> items;
}
