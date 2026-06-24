package org.be.manager.security.service.interfaces;

import org.be.manager.security.dto.request.CreateUserRequest;
import org.be.manager.shared.dto.response.CreateUpdateResponse;

public interface IAccountService {
    CreateUpdateResponse createUser(CreateUserRequest createUserRequest);
}