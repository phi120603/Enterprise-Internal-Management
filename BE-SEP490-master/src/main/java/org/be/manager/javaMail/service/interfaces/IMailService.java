package org.be.manager.javaMail.service.interfaces;

import jakarta.mail.MessagingException;

public interface IMailService {
    void sendMail(String to, String subject, String content) throws MessagingException;
}
