package org.be.manager.application.dto.request.softgrn;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class BaseSoftGrnRequest {
    /** Optional: nếu truyền replacementOrderId và items rỗng, BE sẽ tự map từ các dòng fail của đơn sản xuất bù. */
    private java.util.UUID replacementOrderId;
}