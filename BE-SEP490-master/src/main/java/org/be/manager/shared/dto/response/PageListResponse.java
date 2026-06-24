package org.be.manager.shared.dto.response;

import lombok.*;

import java.util.List;

/**
 * Danh sách có phân trang phía server: {@code items} là một trang, {@code total} là số bản ghi sau lọc/sắp.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class PageListResponse<T> {
    private List<T> items;
    private long total;
}
