package org.be.manager.javaMail.service.impl;

import jakarta.mail.MessagingException;
import lombok.AllArgsConstructor;
import org.be.manager.javaMail.service.interfaces.IMailService;
import org.be.manager.util.AppProperties;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

@Service
@AllArgsConstructor
public class MailServiceImpl implements IMailService {

    private final JavaMailSender mailSender;
    private final AppProperties appProperties;
    @Override
    public void sendMail(String to, String subject, String content) throws MessagingException {
        var message = mailSender.createMimeMessage();
        var helper = new MimeMessageHelper(message, "utf-8");
        helper.setFrom(appProperties.getOwnerEmail());
        helper.setTo(to);
        helper.setSubject(subject);
        helper.setText(content, true);
        mailSender.send(message);
    }
}
