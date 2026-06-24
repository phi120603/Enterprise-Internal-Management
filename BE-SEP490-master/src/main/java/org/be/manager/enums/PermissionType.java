package org.be.manager.enums;

public enum PermissionType {
    // ==================== Home ====================
    HOME,

    // ==================== Development / Admin-Exclusive ====================
    ADMIN,

    // ==================== Planning ====================
    PLANNING,
    PROJECT,
    PLAN,

    // ==================== RD ====================
    COLLECTION,
    DRAFT,
    SKETCH,

    // ==================== Fabric ====================
    FABRIC,

    // ==================== Inventory ====================
    WAREHOUSE,
    ITEM,

    // ==================== Application ====================
    SOFT_GRN,
    QC,
    HARD_GRN,
    REPLACEMENT_ORDER,
    OUTBOUND_NOTE,
    PROPOSAL,
    APPLICATION,
    RECORD,

    // ==================== System ====================
    USER,
    DEPARTMENT,
    VENDOR,
    PERMISSION
}
