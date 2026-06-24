package org.be.manager.configuration;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.NonNull;
import lombok.RequiredArgsConstructor;
import org.be.manager.util.JwtTokenUtil;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Component
@RequiredArgsConstructor
public class JwtTokenFilter extends OncePerRequestFilter {
    private final JwtTokenUtil jwtTokenUtil;

    private final UserDetailsService userDetailsService;

    @Override
    protected void doFilterInternal(@NonNull HttpServletRequest request,
                                    @NonNull HttpServletResponse response,
                                    @NonNull FilterChain filterChain) throws ServletException, IOException {

        // get uthorixtion heder and validate
        final String header = request.getHeader(HttpHeaders.AUTHORIZATION);
        System.out.println("jwt filter chaty ");
        if (header == null || !header.startsWith("Bearer ")) {
            System.out.println("khong co token");
            filterChain.doFilter(request, response);
            return;
        }

        // get jwt token nad vaidete
        final String token = header.split(" ")[1].trim();
        try {

            // get email
            final String email = jwtTokenUtil.extractEmail(token);
            System.out.println("emtail token " + email );

            // if not authenticate
            if (email != null &&
                    SecurityContextHolder.getContext().getAuthentication() == null) {
                //  Load user from DB
                UserDetails userDetails = userDetailsService.loadUserByUsername(email);
                System.out.println("UserDetails class: " + userDetails.getClass().getName());

                //validate
                if (jwtTokenUtil.isTokenValid(token, userDetails)) {

                    UsernamePasswordAuthenticationToken authToken =
                            new UsernamePasswordAuthenticationToken(
                                    userDetails,
                                    null,
                                    userDetails.getAuthorities()
                            );

                    authToken.setDetails(
                            new WebAuthenticationDetailsSource().buildDetails(request)
                    );

                    SecurityContextHolder.getContext().setAuthentication(authToken);
                }
            }

        } catch (AuthenticationException e) {
            SecurityContextHolder.clearContext();
            response.setStatus(HttpStatus.UNAUTHORIZED.value());
            response.setContentType("application/json");
            response.getWriter().write("{\"message\":\"Unauthorized\",\"code\":\"ACCOUNT_DISABLED\",\"status\":401}");
            return;
        } catch (Exception e) {
            SecurityContextHolder.clearContext();
            response.setStatus(HttpStatus.UNAUTHORIZED.value());
            response.setContentType("application/json");
            response.getWriter().write("{\"message\":\"Unauthorized\",\"status\":401}");
            return;
        }

        filterChain.doFilter(request, response);
    }

}