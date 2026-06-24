package org.be.manager.enums;

public enum PermissionKey {
    // ==================== Home Page Components ====================
    /** Show draft carousel on home */
    PERM_HOME_DRAFT_CAROUSEL_DISPLAY,
    /** Show sketch carousel on home */
    PERM_HOME_SKETCH_CAROUSEL_DISPLAY,
    /** Show item carousel on home */
    PERM_HOME_ITEM_CAROUSEL_DISPLAY,
    /** Show pending applications list on home */
    PERM_HOME_PENDING_APPS_DISPLAY,
    /** Show latest applications list on home */
    PERM_HOME_LATEST_APPS_DISPLAY,

    // ==================== Development ====================
    /** Access development/debug pages */
    PERM_DEV_PAGE_ACCESS,

    // ==================== Planning ====================
    /** View project list */
    PERM_PLANNING_PROJECT_LIST_VIEW,
    /** View project detail */
    PERM_PLANNING_PROJECT_DETAIL_VIEW,
    /** Create project */
    PERM_PLANNING_PROJECT_CREATE,
    /** Update project */
    PERM_PLANNING_PROJECT_UPDATE,
    /** View plan detail */
    PERM_PLANNING_PLAN_DETAIL_VIEW,
    /** Create design plan */
    PERM_PLANNING_DESIGN_PLAN_CREATE,
    /** Create production plan */
    PERM_PLANNING_PRODUCTION_PLAN_CREATE,
    /** Edit plan */
    PERM_PLANNING_PLAN_UPDATE,
    /** Create phase */
    PERM_PLANNING_PHASE_CREATE,
    /** View phase detail */
    PERM_PLANNING_PHASE_DETAIL_VIEW,
    /** Update phase */
    PERM_PLANNING_PHASE_UPDATE,
    /** Create task */
    PERM_PLANNING_TASK_CREATE,
    /** Assign admin to task */
    PERM_PLANNING_TASK_ASSIGN_ADMIN,
    /** View task detail */
    PERM_PLANNING_TASK_DETAIL_VIEW,
    /** Update task */
    PERM_PLANNING_TASK_UPDATE,
    /** Update productivity config */
    PERM_PLANNING_PRODUCTIVITY_UPDATE,
    /** Create execution on task */
    PERM_PLANNING_EXECUTION_CREATE,
    /** Create execution without assignee */
    PERM_PLANNING_EXECUTION_CREATE_WITHOUT_ASSIGNEE,

    // ==================== RD - Collection ====================
    /** View collection list */
    PERM_RD_COLLECTION_LIST_VIEW,
    /** View collection detail */
    PERM_RD_COLLECTION_DETAIL_VIEW,
    /** Create collection */
    PERM_RD_COLLECTION_CREATE,
    /** Update collection */
    PERM_RD_COLLECTION_UPDATE,

    // ==================== RD - Draft ====================
    /** View draft list */
    PERM_RD_DRAFT_LIST_VIEW,
    /** View draft detail */
    PERM_RD_DRAFT_DETAIL_VIEW,
    /** Create draft */
    PERM_RD_DRAFT_CREATE,
    /** Update draft */
    PERM_RD_DRAFT_UPDATE,

    // ==================== RD - Sketch ====================
    /** View sketch list */
    PERM_RD_SKETCH_LIST_VIEW,
    /** View sketch detail */
    PERM_RD_SKETCH_DETAIL_VIEW,
    /** Create sketch */
    PERM_RD_SKETCH_CREATE,
    /** Update sketch */
    PERM_RD_SKETCH_UPDATE,

    // ==================== Fabric Category ====================
    /** View fabric list */
    PERM_FABRIC_LIST_VIEW,
    /** View fabric detail */
    PERM_FABRIC_DETAIL_VIEW,
    /** Create fabric */
    PERM_FABRIC_CREATE,
    /** Update fabric */
    PERM_FABRIC_UPDATE,

    // ==================== Inventory - Warehouse ====================
    /** View warehouse list */
    PERM_INVENTORY_WAREHOUSE_LIST_VIEW,
    /** View warehouse detail */
    PERM_INVENTORY_WAREHOUSE_DETAIL_VIEW,
    /** Create warehouse */
    PERM_INVENTORY_WAREHOUSE_CREATE,
    /** Update warehouse */
    PERM_INVENTORY_WAREHOUSE_UPDATE,
    /** Update warehouse status */
    PERM_INVENTORY_WAREHOUSE_UPDATE_STATUS,

    // ==================== Inventory - Item ====================
    /** View item list */
    PERM_INVENTORY_ITEM_LIST_VIEW,
    /** View item detail */
    PERM_INVENTORY_ITEM_DETAIL_VIEW,
    /** Update item */
    PERM_INVENTORY_ITEM_UPDATE,
    /** Update item status */
    PERM_INVENTORY_ITEM_UPDATE_STATUS,

    // ==================== Application ====================
    /** View unified application list */
    PERM_APP_APPLICATION_LIST_VIEW,

    // ==================== Application - Proposal ====================
    /** View proposal list */
    PERM_APP_PROPOSAL_LIST_VIEW,
    /** View proposal detail */
    PERM_APP_PROPOSAL_DETAIL_VIEW,
    /** Review proposal step 1 */
    PERM_APP_PROPOSAL_REVIEW_STEP_1,
    /** Review proposal step 2 */
    PERM_APP_PROPOSAL_REVIEW_STEP_2,

    // ==================== Record ====================
    /** View record list */
    PERM_APP_RECORD_LIST_VIEW,
    /** View record detail */
    PERM_APP_RECORD_DETAIL_VIEW,
    /** Create record */
    PERM_APP_RECORD_CREATE,
    /** Review record step 1 */
    PERM_APP_RECORD_REVIEW_STEP_1,

    // ==================== Application - Soft GRN ====================
    /** View soft GRN list */
    PERM_APP_SOFT_GRN_LIST_VIEW,
    /** View soft GRN detail */
    PERM_APP_SOFT_GRN_DETAIL_VIEW,
    /** Create soft GRN */
    PERM_APP_SOFT_GRN_CREATE,
    /** Create soft GRN */
    PERM_APP_SOFT_GRN_UPDATE,
    /** Review soft GRN step 1 */
    PERM_APP_SOFT_GRN_REVIEW_STEP_1,

    // ==================== Application - QC ====================
    /** View QC list */
    PERM_APP_QC_LIST_VIEW,
    /** View QC detail */
    PERM_APP_QC_DETAIL_VIEW,
    /** Create QC */
    PERM_APP_QC_CREATE,
    /** Create QC */
    PERM_APP_QC_UPDATE,
    /** Review QC step 1 */
    PERM_APP_QC_REVIEW_STEP_1,

    // ==================== Application - Hard GRN ====================
    /** View hard GRN list */
    PERM_APP_HARD_GRN_LIST_VIEW,
    /** View hard GRN detail */
    PERM_APP_HARD_GRN_DETAIL_VIEW,
    /** Create hard GRN */
    PERM_APP_HARD_GRN_CREATE,
    /** Create hard GRN */
    PERM_APP_HARD_GRN_UPDATE,
    /** Review hard GRN step 1 */
    PERM_APP_HARD_GRN_REVIEW_STEP_1,

    // ==================== Application - Replacement Order ====================
    /** View replacement order list */
    PERM_APP_REPLACEMENT_ORDER_LIST_VIEW,
    /** View replacement order detail */
    PERM_APP_REPLACEMENT_ORDER_DETAIL_VIEW,
    /** Create replacement order */
    PERM_APP_REPLACEMENT_ORDER_CREATE,
    /** Create replacement order */
    PERM_APP_REPLACEMENT_ORDER_UPDATE,
    /** Review replacement order step 1 */
    PERM_APP_REPLACEMENT_ORDER_REVIEW_STEP_1,

    // ==================== Application - Outbound Note ====================
    /** View outbound note list */
    PERM_APP_OUTBOUND_NOTE_LIST_VIEW,
    /** View outbound note detail */
    PERM_APP_OUTBOUND_NOTE_DETAIL_VIEW,
    /** Create outbound note */
    PERM_APP_OUTBOUND_NOTE_CREATE,
    /** Create outbound note */
    PERM_APP_OUTBOUND_NOTE_UPDATE,
    /** Review outbound note step 1 */
    PERM_APP_OUTBOUND_NOTE_REVIEW_STEP_1,

    // ==================== System - User ====================
    /** View employee list */
    PERM_SYSTEM_USER_LIST_VIEW,
    /** Only show staff user that in the user department */
    PERM_SYSTEM_USER_LIST_VIEW_ONLY_OWN_EMPLOYEE_VIEW,
    /** Show admin user in list */
    PERM_SYSTEM_USER_LIST_VIEW_ALL_ADMIN,
    /** View employee detail */
    PERM_SYSTEM_USER_DETAIL_VIEW,
    /** Update employee */
    PERM_SYSTEM_USER_UPDATE,
    /** Update employee status */
    PERM_SYSTEM_USER_UPDATE_STATUS,
    /** Access create user page */
    PERM_SYSTEM_USER_CREATE,
    /** Khi tạo/cập nhật nhân viên, chỉ được thao tác với nhân viên cùng phòng ban và vai trò staff */
    PERM_SYSTEM_USER_WRITE_SCOPE_OWN_DEPT_ONLY,
    /** Được phép chọn phòng Ban Lãnh Đạo (BOD) khi tạo hoặc cập nhật nhân viên */
    PERM_SYSTEM_USER_WRITE_ALLOW_BOD_DEPT,
    /**
     * Được phép gán vai trò Quản trị viên (Admin) khi tạo hoặc cập nhật nhân viên.
     * ⚠ CRITICAL: Chỉ admin mới được có quyền này — cấp sai có thể dẫn đến leo thang đặc quyền.
     */
    PERM_SYSTEM_USER_WRITE_ALLOW_ADMIN_ROLE,

    // ==================== System - Permission Config ====================
    /** View permission management list page */
    PERM_SYSTEM_PERMISSION_LIST_VIEW,
    /**
     * Truy cập trang cấu hình phân quyền, xem các quyền không dành riêng cho admin.
     * ⚠ WARNING: Chỉ cấp cho BOD và quản lý tin cậy. Trang này cho phép thay đổi quyền của toàn hệ thống.
     */
    PERM_SYSTEM_PERMISSION_VIEW,
    /**
     * Chỉnh sửa giá trị phân quyền cho các quyền không dành riêng cho admin.
     * ⚠ WARNING: Người có quyền này có thể cấp hoặc thu hồi quyền của bất kỳ vai trò/phòng ban nào.
     */
    PERM_SYSTEM_PERMISSION_UPDATE,
    /**
     * Xem danh sách các quyền dành riêng cho admin (admin-exclusive permissions).
     * ⚠ CRITICAL WARNING: Chỉ admin mới có quyền này. Tuyệt đối không cấp cho vai trò khác —
     * làm vậy sẽ cho phép người không phải admin nhìn thấy và tiềm ẩn nguy cơ thao túng các quyền cốt lõi.
     */
    PERM_SYSTEM_PERMISSION_ADMIN_VIEW,
    /**
     * Chỉnh sửa giá trị phân quyền cho các quyền dành riêng cho admin.
     * ⚠ CRITICAL WARNING: Chỉ admin mới có quyền này. Việc cấp quyền này cho bất kỳ ai khác
     * có thể dẫn đến leo thang đặc quyền và mất kiểm soát hệ thống hoàn toàn.
     */
    PERM_SYSTEM_PERMISSION_ADMIN_UPDATE,

    // ==================== System - Department ====================
    /** View department list */
    PERM_SYSTEM_DEPARTMENT_LIST_VIEW,
    /** Tell frontend to go to department detail page if PERM_SYSTEM_DEPARTMENT_LIST_VIEW is false and this is true */
    PERM_SYSTEM_DEPARTMENT_ONLY_OWN_DETAIL_VIEW,
    /** View department detail */
    PERM_SYSTEM_DEPARTMENT_DETAIL_VIEW,
    /** Create department */
    PERM_SYSTEM_DEPARTMENT_CREATE,
    /** Update department */
    PERM_SYSTEM_DEPARTMENT_UPDATE,
    /** Update department status */
    PERM_SYSTEM_DEPARTMENT_UPDATE_STATUS,

    // ==================== System - Vendor ====================
    /** View vendor list */
    PERM_SYSTEM_VENDOR_LIST_VIEW,
    /** View vendor detail */
    PERM_SYSTEM_VENDOR_DETAIL_VIEW,
    /** Create vendor */
    PERM_SYSTEM_VENDOR_CREATE,
    /** Update vendor */
    PERM_SYSTEM_VENDOR_UPDATE,
    /** Update vendor status */
    PERM_SYSTEM_VENDOR_UPDATE_STATUS,

    // ==================== Sidebar - Application Group ====================
    /** Sidebar visibility: Applications */
    PERM_SIDEBAR_APP_APPLICATIONS,
    /** Sidebar visibility: Proposals */
    PERM_SIDEBAR_APP_PROPOSALS,
    /** Sidebar visibility: Records */
    PERM_SIDEBAR_APP_RECORDS,
    /** Sidebar visibility: Soft GRNs */
    PERM_SIDEBAR_APP_SOFT_GRNS,
    /** Sidebar visibility: QCs */
    PERM_SIDEBAR_APP_QCS,
    /** Sidebar visibility: Replacement Orders */
    PERM_SIDEBAR_APP_REPLACEMENT_ORDERS,
    /** Sidebar visibility: Hard GRNs */
    PERM_SIDEBAR_APP_HARD_GRNS,
    /** Sidebar visibility: Outbound Notes */
    PERM_SIDEBAR_APP_OUTBOUND_NOTES,

    // ==================== Sidebar - Planning ====================
    /** Sidebar visibility: Planning */
    PERM_SIDEBAR_PLANNING,

    // ==================== Sidebar - System ====================
    /** Sidebar visibility: System - Accounts */
    PERM_SIDEBAR_SYSTEM_ACCOUNTS,
    /** Sidebar visibility: System - Departments */
    PERM_SIDEBAR_SYSTEM_DEPARTMENTS,
    /** Sidebar visibility: System - Vendors */
    PERM_SIDEBAR_SYSTEM_VENDORS,
    /** Sidebar visibility: System - Permissions */
    PERM_SIDEBAR_SYSTEM_PERMISSIONS,

    // ==================== Sidebar - RD ====================
    /** Sidebar visibility: RD - Collections */
    PERM_SIDEBAR_RD_COLLECTIONS,
    /** Sidebar visibility: RD - Drafts */
    PERM_SIDEBAR_RD_DRAFTS,
    /** Sidebar visibility: RD - Sketches */
    PERM_SIDEBAR_RD_SKETCHES,
    /** Sidebar visibility: RD - Fabrics */
    PERM_SIDEBAR_RD_FABRICS,

    // ==================== Sidebar - Inventory ====================
    /** Sidebar visibility: Inventory - Warehouses */
    PERM_SIDEBAR_INVENTORY_WAREHOUSES,
    /** Sidebar visibility: Inventory - Items */
    PERM_SIDEBAR_INVENTORY_ITEMS,
    /** Sidebar visibility: Inventory - Fabrics */
    PERM_SIDEBAR_INVENTORY_FABRICS,

    // ==================== Sidebar - Development ====================
    /** Sidebar visibility: Development (admin-exclusive) */
    PERM_SIDEBAR_DEV;
}
