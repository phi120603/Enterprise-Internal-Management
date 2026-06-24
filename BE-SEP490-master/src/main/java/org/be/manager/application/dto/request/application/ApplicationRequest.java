
package org.be.manager.application.dto.request.application;

import lombok.*;
import org.be.manager.enums.ApplicationType;

import java.util.Date;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class ApplicationRequest {
    private String title;
    private Date createAt;
    private ApplicationType applicationType;

    public ApplicationRequest(String title, ApplicationType applicationType) {
        this.title = title;
        this.applicationType = applicationType;
    }
}
