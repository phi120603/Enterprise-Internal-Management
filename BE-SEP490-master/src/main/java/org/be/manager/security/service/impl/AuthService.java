package org.be.manager.security.service.impl;

import lombok.AllArgsConstructor;
import org.be.manager.configuration.MyUserDetail;
import org.be.manager.entity.Users;
import org.be.manager.security.dto.request.AuthRequest;
import org.be.manager.security.dto.response.AuthResponse;
import org.be.manager.util.JwtTokenUtil;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@AllArgsConstructor
public class AuthService implements org.be.manager.security.service.interfaces.IAuthService {
    private final AuthenticationManager authenticationManager;
    private final JwtTokenUtil jwtTokenUtil;

    public AuthResponse authenticate(AuthRequest authRequest) throws AuthenticationException {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        authRequest.getEmail(),
                        authRequest.getPassword()
                )
        );
        MyUserDetail userDetail = (MyUserDetail) authentication.getPrincipal();
        Users users = userDetail.getMyAppUser();
        var token = jwtTokenUtil.generateToken(userDetail);
        AuthResponse authResponse = new AuthResponse();
        authResponse.setToken(token);
        authResponse.setEmail(users.getEmail());

        List<String> roles = users.getDepartmentUserRoles()
                .stream()
                .filter(dur -> dur.getRole() != null)
                .map(dur -> dur.getRole().getCodeRole().name())
                .toList();
        authResponse.setRole(roles);

        List<String> department = users.getDepartmentUserRoles()
                .stream()
                .filter(dur -> dur.getDepartment() != null)
                .map(dur -> dur.getDepartment().getDepartmentCode())
                .toList();
        authResponse.setDepartment(department);
        return authResponse;
    }
}
