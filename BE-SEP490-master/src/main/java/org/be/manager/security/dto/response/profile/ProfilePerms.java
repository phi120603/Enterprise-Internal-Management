package org.be.manager.security.dto.response.profile;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProfilePerms {
    // Sidebar
    private boolean canViewApplicationGroupApplicationsSidebar;
    private boolean canViewApplicationGroupProposalsSidebar;
    private boolean canViewApplicationGroupRecordsSidebar;
    private boolean canViewApplicationGroupSoftGrnsSidebar;
    private boolean canViewApplicationGroupQcsSidebar;
    private boolean canViewApplicationGroupReplacementOrdersSidebar;
    private boolean canViewApplicationGroupHardGrnsSidebar;
    private boolean canViewApplicationGroupOutboundNotesSidebar;

    private boolean canViewPlanningSidebar;

    private boolean canViewSystemAccountsSidebar;
    private boolean canViewSystemDepartmentsSidebar;
    private boolean canViewSystemVendorsSidebar;
    private boolean canViewSystemPermissionsSidebar;

    private boolean canViewRdCollectionsSidebar;
    private boolean canViewRdDraftsSidebar;
    private boolean canViewRdSketchesSidebar;
    private boolean canViewRdFabricsSidebar;

    private boolean canViewInventoryWarehousesSidebar;
    private boolean canViewInventoryItemsSidebar;
    private boolean canViewInventoryFabricsSidebar;

    private boolean canViewDevSidebar;

    // Home page carousels
    private boolean canViewHomeDraftCarousel;
    private boolean canViewHomeSketchCarousel;
    private boolean canViewHomeItemCarousel;
    private boolean canViewHomePendingApplicationsCarousel;
    private boolean canViewHomeLatestApplicationsCarousel;
}
