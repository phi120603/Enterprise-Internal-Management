package org.be.manager.rad.service.impl.sketch;

import lombok.RequiredArgsConstructor;
import org.be.manager.entity.DepartmentUserRole;
import org.be.manager.enums.PermissionKey;
import org.be.manager.enums.SketchStatus;
import org.be.manager.perm.service.impl.PermService;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchDetailPerms;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchTablePerms;
import org.be.manager.rad.repository.TechnicalSketchRepository;
import org.be.manager.rad.service.interfaces.sketch.ITechnicalSketchPermService;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class TechnicalSketchPermService implements ITechnicalSketchPermService {

    private final TechnicalSketchRepository technicalSketchRepository;
    private final PermService permService;

    @Override
    public void checkTechnicalListView() {
        permService.requireCurrentUserPermission(PermissionKey.PERM_RD_SKETCH_LIST_VIEW);
    }

    @Override
    public TechnicalSketchTablePerms buildTechnicalSketchTablePerms() {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        return new TechnicalSketchTablePerms(
            permService.hasPermission(primaryRole, PermissionKey.PERM_RD_SKETCH_DETAIL_VIEW),
            permService.hasPermission(primaryRole, PermissionKey.PERM_RD_SKETCH_CREATE)
        );
    }

    @Override
    public void checkTechnicalDetailView(UUID id) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_RD_SKETCH_DETAIL_VIEW);
    }

    @Override
    public TechnicalSketchDetailPerms buildTechnicalSketchDetailPerms(UUID id) {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        return new TechnicalSketchDetailPerms(
                canUpdateTechnicalSketch(id, primaryRole),
                permService.hasPermission(primaryRole, PermissionKey.PERM_RD_SKETCH_CREATE),
                permService.hasPermission(primaryRole, PermissionKey.PERM_FABRIC_DETAIL_VIEW)
        );
    }

    private boolean canUpdateTechnicalSketch(UUID id, DepartmentUserRole primaryRole) {
        if (!permService.hasPermission(primaryRole, PermissionKey.PERM_RD_SKETCH_UPDATE)) {
            return false;
        }

        return technicalSketchRepository.findById(id)
                .map(sketch -> sketch.getSketchStatus() == SketchStatus.REJECTED_BY_HOD)
                .orElse(false);
    }

    @Override
    public void checkTechnicalCreate() {
        permService.requireCurrentUserPermission(PermissionKey.PERM_RD_SKETCH_CREATE);
    }

    @Override
    public void checkTechnicalUpdate(UUID id) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_RD_SKETCH_UPDATE);
    }
}
