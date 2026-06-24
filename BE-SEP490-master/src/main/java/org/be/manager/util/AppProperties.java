package org.be.manager.util;

import lombok.Getter;
import lombok.Setter;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

@Component
@Setter
@Getter
public class AppProperties {
    @Value("${app.host}")
    private String host;
    @Value("${spring.mail.username}")
    private String ownerEmail;
}
