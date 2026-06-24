package org.be.manager.security.service.interfaces;

import jakarta.mail.MessagingException;

public interface IRedisService {
    void sendOtp(String email) throws MessagingException;

    void resetPassword(String email, String otp, String newPassword);
}
