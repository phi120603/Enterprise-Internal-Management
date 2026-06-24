package org.be.manager.security.service.interfaces;

import org.be.manager.security.dto.request.AuthRequest;
import org.be.manager.security.dto.response.AuthResponse;

public interface IAuthService {
    AuthResponse authenticate(AuthRequest authRequest);
}
