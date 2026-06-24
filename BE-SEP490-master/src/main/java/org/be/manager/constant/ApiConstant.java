package org.be.manager.constant;

import static org.be.manager.constant.ApiConstant.Authentication.AUTH;

public class ApiConstant {
    public static final String API = "/api";


    public static class Authentication {
        public static final String AUTH = API + "/auth";
        public static final String FORGOT_PASSWORD = "/forgot-password";
        public static final String RESET_PASSWORD = "/reset-password";
        public static final String LOGOUT = "/logout";
    }

    public static class User {
        public static final String USERS = AUTH + "/users";

        // me / profile
        public static final String ME = "/me";

        // user listing / management
        public static final String ALL_USERS = "/all_users";
        public static final String USER_BY_ID = "/{id}";
        public static final String MANAGER_USER_CREATE = "/create_manager";
        public static final String USER_UPDATE_BY_ID = "/{id}/update";

        // password
        public static final String CHANGE_PASSWORD = "/change-password";

        // Security matcher patterns
        public static final String USER_BY_ID_PATTERN = "/**";
        public static final String USER_UPDATE_BY_ID_PATTERN = "/*/update";

        /** Not in frontend api-routes **/
        public static final String PROFILE_IMAGE = "/{userId}/profileimage";
        public static final String TRANSFER_DEPARTMENT = "/transfer-department";
        public static final String PROFILE_IMAGE_PATTERN = "/*/profileimage";
        public static final String TRANSFER_DEPARTMENT_PATTERN = "/*/transfer-department";
        /** Legacy UserController base path (no /api/auth prefix). */
        public static final String LEGACY_USERS = "/users";
        public static final String CREATE_USER = "/create_user";
        public static final String FORGOT_PASSWORD_LEGACY = "/forgot_password";
        public static final String RESET_PASSWORD_LEGACY = "/reset_password";
        /** Intentional typo — kept for backward-compat with existing clients. */
        public static final String CHANGE_PASSWORD_LEGACY_TYPO = "chang_password";
        public static final String CHANGE_PASSWORD_LEGACY = "/change_password";
    }

    public static class Departments {
        public static final String DEPARTMENTS = AUTH + "/departments";
        public static final String ALL_DEPARTMENTS = "/all_departments";
        public static final String DEPARTMENT_BY_ID = "/{id}";
        public static final String DEPARTMENT_CREATE = "/create";
        public static final String DEPARTMENT_UPDATE_BY_ID = "/{id}/update";

        // Security matcher patterns
        public static final String DEPARTMENT_BY_ID_PATTERN = "/**";
        public static final String DEPARTMENT_UPDATE_BY_ID_PATTERN = "/*/update";
    }

    public static class Notification {
        public static final String NOTIFICATION = AUTH + "/notifications";
        public static final String NOTIFICATION_UNREAD = "/unread";
        public static final String CREATE_NOTIFICATION_FOR_ALL = "/createall";
        public static final String READ_NOTIFICATION = "/read/{notificationId}";
        public static final String READ_ALL_NOTIFICATION = "/readall";

        // Security matcher patterns
        public static final String READ_NOTIFICATION_PATTERN = "/read/**";
    }

    public static class Application {
        public static final String APPLICATION = AUTH + "/applications";

        // application list
        public static final String ALL_APPLICATION = "/allapplication";

        // proposals
        public static final String ALL_PROPOSAL = "/allproposal";
        public static final String PROPOSAL_DETAIL_BY_ID = "/proposal/{id}";
        public static final String PROPOSAL_BY_APP_ID = "/proposal/application/{id}";
        public static final String PROPOSAL_APPROVE = "/proposal/{id}/approve";
        public static final String PROPOSAL_REJECT = "/proposal/{id}/reject";

        // qc
        public static final String ALL_QC_REL = "/allqc";
        public static final String CREATE_QC = "/createqc";
        public static final String QC_BY_ID = "/qc/{id}";
        public static final String QC_UPDATE_BY_ID = "/qc/{id}/update";
        public static final String QC_BY_APP_ID = "/qc/application/{id}";
        public static final String QC_APPROVE = "/qc/{id}/approve";
        public static final String QC_REJECT = "/qc/{id}/reject";

        // replacement orders
        public static final String ALL_REPLACEMENT_ORDER = "/allreplacementorder";
        public static final String REPLACEMENT_ORDER_BY_ID = "/replacementorder/{id}";
        public static final String REPLACEMENT_ORDER_UPDATE_BY_ID = "/replacementorder/{id}/update";
        public static final String REPLACEMENT_ORDER_BY_APP_ID = "/replacementorder/application/{id}";
        public static final String CREATE_REPLACEMENT_ORDER = "/createreplacementorder";
        public static final String REPLACEMENT_ORDER_APPROVE = "/replacementorder/{id}/approve";
        public static final String REPLACEMENT_ORDER_REJECT = "/replacementorder/{id}/reject";

        // hard GRN
        public static final String ALL_HARD_GRN = "/allhardgrn";
        public static final String HARD_GRN_BY_ID = "/hardgrn/{id}";
        public static final String HARD_GRN_UPDATE_BY_ID = "/hardgrn/{id}/update";
        public static final String HARD_GRN_BY_APP_ID = "/hardgrn/application/{id}";
        public static final String CREATE_HARD_GRN = "/createhardgrn";
        public static final String HARD_GRN_APPROVE = "/hardgrn/{id}/approve";
        public static final String HARD_GRN_REJECT = "/hardgrn/{id}/reject";

        // outbound notes
        public static final String ALL_OUTBOUND_NOTE = "/alloutboundnote";
        public static final String OUTBOUND_NOTE_BY_ID = "/outboundnote/{id}";
        public static final String OUTBOUND_NOTE_UPDATE_BY_ID = "/outboundnote/{id}/update";
        public static final String OUTBOUND_NOTE_BY_APP_ID = "/outboundnote/application/{id}";
        public static final String CREATE_OUTBOUND_NOTE = "/createoutboundnote";
        public static final String OUTBOUND_NOTE_APPROVE = "/outboundnote/{id}/approve";
        public static final String OUTBOUND_NOTE_REJECT = "/outboundnote/{id}/reject";

        // scoped form-context detail endpoints
        public static final String CREATEHARDGRN_SOFTGRN_DETAIL = "/createhardgrn/softgrn/{id}";
        public static final String CREATEQC_SOFTGRN_DETAIL = "/createqc/softgrn/{id}";
        public static final String CREATEREPLACEMENTORDER_SOFTGRN_DETAIL = "/createreplacementorder/softgrn/{id}";
        public static final String CREATEOUTBOUNDNOTE_HARDGRN_DETAIL = "/createoutboundnote/hardgrn/{id}";
        public static final String UPDATEOUTBOUNDNOTE_HARDGRN_DETAIL = "/updateoutboundnote/hardgrn/{id}";
        public static final String CREATEOUTBOUNDNOTE_TECHNICAL_DETAIL = "/createoutboundnote/technical/{id}";
        public static final String UPDATEOUTBOUNDNOTE_TECHNICAL_DETAIL = "/updateoutboundnote/technical/{id}";
        public static final String CREATEOUTBOUNDNOTE_QC_DETAIL = "/createoutboundnote/qc/{id}";
        public static final String UPDATEOUTBOUNDNOTE_QC_DETAIL = "/updateoutboundnote/qc/{id}";

        // Security matcher patterns
        public static final String PROPOSAL_DETAIL_BY_ID_PATTERN = "/proposal/*";
        public static final String PROPOSAL_BY_APP_ID_PATTERN = "/proposal/application/*";
        public static final String PROPOSAL_APPROVE_PATTERN = "/proposal/*/approve";
        public static final String PROPOSAL_REJECT_PATTERN = "/proposal/*/reject";
        public static final String QC_BY_ID_PATTERN = "/qc/**";
        public static final String QC_UPDATE_BY_ID_PATTERN = "/qc/*/update";
        public static final String QC_APPROVE_PATTERN = "/qc/*/approve";
        public static final String QC_REJECT_PATTERN = "/qc/*/reject";
        public static final String REPLACEMENT_ORDER_BY_ID_PATTERN = "/replacementorder/**";
        public static final String REPLACEMENT_ORDER_UPDATE_BY_ID_PATTERN = "/replacementorder/*/update";
        public static final String REPLACEMENT_ORDER_APPROVE_PATTERN = "/replacementorder/*/approve";
        public static final String REPLACEMENT_ORDER_REJECT_PATTERN = "/replacementorder/*/reject";
        public static final String HARD_GRN_BY_ID_PATTERN = "/hardgrn/**";
        public static final String HARD_GRN_UPDATE_BY_ID_PATTERN = "/hardgrn/*/update";
        public static final String HARD_GRN_APPROVE_PATTERN = "/hardgrn/*/approve";
        public static final String HARD_GRN_REJECT_PATTERN = "/hardgrn/*/reject";
        public static final String OUTBOUND_NOTE_BY_ID_PATTERN = "/outboundnote/**";
        public static final String OUTBOUND_NOTE_UPDATE_BY_ID_PATTERN = "/outboundnote/*/update";
        public static final String OUTBOUND_NOTE_APPROVE_PATTERN = "/outboundnote/*/approve";
        public static final String OUTBOUND_NOTE_REJECT_PATTERN = "/outboundnote/*/reject";
        public static final String CREATEHARDGRN_SOFTGRN_DETAIL_PATTERN = "/createhardgrn/softgrn/*";
        public static final String CREATEQC_SOFTGRN_DETAIL_PATTERN = "/createqc/softgrn/*";
        public static final String CREATEREPLACEMENTORDER_SOFTGRN_DETAIL_PATTERN = "/createreplacementorder/softgrn/*";
        public static final String CREATEOUTBOUNDNOTE_HARDGRN_DETAIL_PATTERN = "/createoutboundnote/hardgrn/*";
        public static final String UPDATEOUTBOUNDNOTE_HARDGRN_DETAIL_PATTERN = "/updateoutboundnote/hardgrn/*";
        public static final String CREATEOUTBOUNDNOTE_TECHNICAL_DETAIL_PATTERN = "/createoutboundnote/technical/*";
        public static final String UPDATEOUTBOUNDNOTE_TECHNICAL_DETAIL_PATTERN = "/updateoutboundnote/technical/*";
        public static final String CREATEOUTBOUNDNOTE_QC_DETAIL_PATTERN = "/createoutboundnote/qc/*";
        public static final String UPDATEOUTBOUNDNOTE_QC_DETAIL_PATTERN = "/updateoutboundnote/qc/*";

        /** Not in frontend api-routes **/
        public static final String PROPOSAL_REL = "/proposal";
        public static final String QC_REL = "/qc";
    }

    public static class RND {
        public static final String DRAWING = AUTH + "/drawings";

        // Relative sub-paths for method-level annotations
        public static final String ALL_DRAWING = "/alldrawing";
        public static final String DRAWING_BY_ID = "/drawing/{id}";
        public static final String DRAWING_UPDATE_BY_ID = "/drawing/{id}/update";
        public static final String CREATE_DRAWING = "/createdrawing";

        public static final String ALL_DRAFT = "/alldraft";
        public static final String DRAFT_BY_ID = "/draft/{id}";
        public static final String DRAFT_UPDATE_BY_ID = "/draft/{id}/update";
        public static final String CREATE_DRAFT = "/createdraft";

        public static final String ALL_FABRIC = "/allfabric";
        public static final String CATEGORY_BY_ID = "/category/{id}";
        public static final String CATEGORY_UPDATE_BY_ID = "/category/{id}/update";
        public static final String FABRIC_CATEGORIES = "/fabric-categories";

        public static final String ALL_TECHNICAL = "/alltechnical";
        public static final String TECHNICAL_BY_ID = "/technical/{id}";
        public static final String TECHNICAL_UPDATE_BY_ID = "/technical/{id}/update";
        public static final String CREATE_TECHNICAL = "/createtechnical";
        // Security matcher patterns (Spring Security does not support {id} syntax)
        public static final String DRAWING_BY_ID_PATTERN = "/drawing/**";
        public static final String DRAWING_UPDATE_BY_ID_PATTERN = "/drawing/*/update";
        public static final String DRAFT_BY_ID_PATTERN = "/draft/**";
        public static final String DRAFT_UPDATE_BY_ID_PATTERN = "/draft/*/update";
        public static final String CATEGORY_BY_ID_PATTERN = "/category/**";
        public static final String CATEGORY_UPDATE_BY_ID_PATTERN = "/category/*/update";
        public static final String TECHNICAL_BY_ID_PATTERN = "/technical/**";
        public static final String TECHNICAL_UPDATE_BY_ID_PATTERN = "/technical/*/update";
    }

    public static class Hod {
        public static final String HOD = AUTH + "/approval";

        // staff / department
        public static final String STAFF_USER_CREATE = "/create_staff";
    }

    public static class Plan {
        public static final String PLAN = AUTH + "/plans";

        // projects
        public static final String ALL_PROJECT = "/allProject";
        public static final String PROJECT_BY_ID = "/project/{projectId}";
        public static final String CREATE_PROJECT = "/createproject";
        public static final String PROJECT_UPDATE_BY_ID = "/project/{id}/update";

        // plans
        public static final String ALL_PLAN = "/allPlan";
        public static final String CREATE_PLAN = "/createplan";
        public static final String PLAN_BY_ID = "/plan/{id}";
        public static final String PLAN_DETAIL = "/{planId}";

        // phases
        public static final String PHASES = "/phases";
        public static final String PHASE_BY_ID = "/phase/{id}";
        public static final String PHASE_DETAIL = "/phases/{phaseId}";

        // tasks / executions
        public static final String TASKS = "/tasks";
        public static final String TASK_BY_ID = "/task/{id}";
        public static final String TASK_ASSIGNABLE_USERS = "/tasks/assignable-users";
        public static final String EXECUTIONS = "/executions";

        // productivity
        public static final String PRODUCTIVITY_BY_ID = "/productivity/{id}";

        // Security matcher patterns
        public static final String PROJECT_BY_ID_PATTERN = "/project/**";
        public static final String PROJECT_UPDATE_BY_ID_PATTERN = "/project/*/update";
        public static final String PLAN_DETAIL_PATTERN = "/**";
        public static final String PHASE_DETAIL_PATTERN = "/phases/**";
        public static final String PLAN_MATERIALS_PATTERN = "/plan/**";
        public static final String TASK_BY_ID_PATTERN = "/task/**";
        public static final String PHASE_BY_ID_PATTERN = "/phase/**";
        public static final String PRODUCTIVITY_BY_ID_PATTERN = "/productivity/**";

        /** Not in frontend api-routes **/
        public static final String PLAN_MATERIALS = "/plan/{planId}/materials";
        public static final String PLAN_PHASES = "/{planId}/phases";
    }

    public static class Inventory {
        public static final String INVENTORY = AUTH + "/inventory";
        public static final String INVENTORY_ALT = API + "/inventory";

        // soft GRN
        public static final String ALL_SOFT_GRN = "/allsoftgrn";
        public static final String CREATE_SOFT_GRN = "/createsoftgrn";
        public static final String CREATE_SOFT_GRN_SKETCH_DETAIL = "/createsoftgrn/sketch/{id}";
        public static final String SOFT_GRN_BY_ID = "/softgrn/{id}";
        public static final String SOFT_GRN_UPDATE_BY_ID = "/softgrn/{id}/update";
        public static final String SOFT_GRN_BY_APP_ID = "/softgrn/application/{id}";
        public static final String SOFT_GRN_APPROVE = "/softgrn/{id}/approve";
        public static final String SOFT_GRN_REJECT = "/softgrn/{id}/reject";

        // warehouse
        public static final String ALL_WAREHOUSE = "/allwarehouse";
        public static final String WAREHOUSE_BY_ID = "/warehouse/{id}";
        public static final String CREATE_WAREHOUSE = "/createwarehouse";
        public static final String UPDATE_WAREHOUSE = "/updatewarehouse/{id}";

        // items
        public static final String ALL_ITEM = "/allitem";
        public static final String ITEM_BY_ID = "/item/{id}";
        public static final String UPDATE_ITEM = "/item/{id}/update";

        // Security matcher patterns
        public static final String SOFT_GRN_BY_ID_PATTERN = "/softgrn/**";
        public static final String SOFT_GRN_UPDATE_BY_ID_PATTERN = "/softgrn/*/update";
        public static final String SOFT_GRN_APPROVE_PATTERN = "/softgrn/*/approve";
        public static final String SOFT_GRN_REJECT_PATTERN = "/softgrn/*/reject";
        public static final String CREATE_SOFT_GRN_SKETCH_DETAIL_PATTERN = "/createsoftgrn/sketch/*";
        public static final String WAREHOUSE_BY_ID_PATTERN = "/warehouse/**";
        public static final String ITEM_BY_ID_PATTERN = "/item/**";
        public static final String UPDATE_WAREHOUSE_PATTERN = "/updatewarehouse/**";

        /** Not in frontend api-routes **/
        public static final String BACKFILL_WEIGHTED_AVERAGE = "/item/backfill-weighted-average";
    }

    public static class Bod {
        public static final String BOD = AUTH + "/bod";

        // vendors
        public static final String VENDORS = BOD + "/vendors";
        public static final String VENDOR_BY_ID = "/{id}";
        public static final String VENDOR_UPDATE_BY_ID = "/{id}/update";
        public static final String CREATE_VENDOR = "/createvendor";

        // Security matcher patterns
        public static final String VENDOR_BY_ID_PATTERN = "/**";
        public static final String VENDOR_UPDATE_BY_ID_PATTERN = "/*/update";
    }

    public static class Records {
        public static final String RECORDS = AUTH + "/records";
        public static final String RECORD_BY_ID = "/{id}";
        public static final String RECORD_BY_APP_ID = "/application/{id}";
        public static final String CREATE_RECORD = "/create";
        public static final String RECORD_APPROVE = "/{id}/approve";
        public static final String RECORD_REJECT = "/{id}/reject";
        public static final String CREATE_RECORD_OUTBOUND_NOTE_DETAIL = "/create/outboundnote/{id}";
        public static final String CREATE_RECORD_SKETCH_DETAIL = "/create/sketch/{id}";
        public static final String CREATE_RECORD_VENDOR_DETAIL = "/create/vendor/{id}";

        // Security matcher patterns
        public static final String RECORD_BY_ID_PATTERN = "/**";
        public static final String CREATE_RECORD_OUTBOUND_NOTE_DETAIL_PATTERN = "/create/outboundnote/*";
        public static final String CREATE_RECORD_SKETCH_DETAIL_PATTERN = "/create/sketch/*";
        public static final String CREATE_RECORD_VENDOR_DETAIL_PATTERN = "/create/vendor/*";
    }

    public static class PermManagement {
        public static final String PERMISSIONS = AUTH + "/permissions";
        public static final String PERM_BY_ID = "/{id}";
        public static final String PERM_BY_ID_PATTERN = "/**";
    }

    public static class Roles {
        public static final String ROLES = AUTH + "/roles";
        public static final String ALL_ROLES = "/all_roles";
    }

    /**  ── Not in frontend api-routes ──────────────────────────────────────────── **/

    public static class MaterialInventories {
        public static final String MATERIAL_INVENTORY = AUTH + "/material_inventories";
        public static final String ALL_MATERIAL_INVENTORY = "/all_item";
        public static final String MATERIAL_BY_ID_PATTERN = "/**";
    }

    public static class ProductsInventories {
        public static final String PRODUCTS_INVENTORY = AUTH + "/products_inventories";
        public static final String ALL_PRODUCTS_INVENTORY = "/all_items";
        public static final String PRODUCT_BY_ID_PATTERN = "/**";
    }

    public static class Partners {
        public static final String PARTNERS = API + "/partners";
        public static final String PARTNER_BY_ID = "/{id}";
        public static final String PARTNER_BY_ID_PATTERN = "/**";
    }

    public static class Images {
        public static final String IMAGES = API + "/images";
        public static final String UPLOAD = "/upload";
    }
}
