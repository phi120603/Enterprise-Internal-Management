package org.be.manager.plan.service.impl.productivity;

import lombok.RequiredArgsConstructor;
import org.be.manager.enums.PermissionKey;
import org.be.manager.perm.service.impl.PermService;
import org.be.manager.plan.service.interfaces.productivity.IProductivityPermService;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ProductivityPermService implements IProductivityPermService {

    private final PermService permService;

    @Override
    public void checkProductivityUpdate(UUID productivityId) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_PLANNING_PRODUCTIVITY_UPDATE);
    }
}
