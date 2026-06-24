package org.be.manager.security.service.impl;

import jakarta.mail.MessagingException;
import lombok.RequiredArgsConstructor;
import org.be.manager.entity.Users;
import org.be.manager.javaMail.service.impl.MailServiceImpl;
import org.be.manager.security.repository.MyAppUserRepository;
import org.be.manager.util.OtpUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.concurrent.TimeUnit;

@Service
@RequiredArgsConstructor
public class RedisService implements org.be.manager.security.service.interfaces.IRedisService {
    @Autowired
    private MyAppUserRepository repository;

    @Autowired
    private MailServiceImpl mailService;

    @Autowired
    private PasswordEncoder encoder;

    private final RedisTemplate<String, String> redisTemplate;

    public void sendOtp(String email) throws MessagingException {
        repository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Không có email"));
        String otp = OtpUtil.generateOtp();
        String key = "otp:reset_password:" + email;
        redisTemplate.opsForValue().set(key, otp, 5, TimeUnit.MINUTES);
        String subject = "Reset Password OTP";
        String content = """
                <p>Đây là mã OTP của bạn: <b>%s</b></p>
                <p>Mã OTP này sẽ tồn tại trong 5 phút</p>
                """.formatted(otp);
        mailService.sendMail(email, subject, content);
    }

    public void resetPassword(String email, String otp, String newPassword) {
        if (!verifyOtp(email, otp)) {
            throw new RuntimeException("otp khong dung hoac het han");
        }
        Users users = repository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Không có email"));
        users.setPassword(encoder.encode(newPassword));
        repository.save(users);
        String key = "otp:reset_password:" + email;
        redisTemplate.delete(key);
    }

    public boolean verifyOtp(String email, String otp) {
        String key = "otp:reset_password:" + email;
        Object value = redisTemplate.opsForValue().get(key);
        if (value == null) {
            return false;
        }
        return value.toString().equals(otp);
    }
}
