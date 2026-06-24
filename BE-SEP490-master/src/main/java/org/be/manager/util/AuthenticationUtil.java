package org.be.manager.util;

import org.be.manager.configuration.MyUserDetail;
import org.be.manager.entity.Users;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;

import java.util.UUID;

public class AuthenticationUtil {
    public static Users getCurrentUser() {
        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();
        System.out.println(
                SecurityContextHolder.getContext().getAuthentication().getPrincipal().getClass()
        );
        if (authentication == null ||
                !authentication.isAuthenticated()) {
            return null;
        }

        Object principal = authentication.getPrincipal();


        if (principal instanceof MyUserDetail userDetails) {
            return userDetails.getMyAppUser();
        }

        return null;
    }

    public static UUID getCurrentUserId() {
        Users user = getCurrentUser();
        return user != null ? user.getId() : null;
    }
}
