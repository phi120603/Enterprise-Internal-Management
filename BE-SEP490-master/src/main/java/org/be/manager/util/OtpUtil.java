package org.be.manager.util;

import java.security.SecureRandom;

public class OtpUtil {
    private static final SecureRandom random = new SecureRandom();
    public static String generateOtp() {
        int otp = 10000 + random.nextInt(90000);
        return String.valueOf(otp);
    }
}
