export const QUERY_CONFIG = {
  /** Dữ liệu coi là “tươi” trong khoảng này → ít refetch không cần thiết. */
  staleTimeMs: 5 * 60 * 1000,
  /** TanStack Query v5: thời gian giữ cache sau khi không còn subscriber (mặc định 5 phút). */
  gcTimeMs: 30 * 60 * 1000,
  retry: 2,
  refetchOnWindowFocus: false,
};

export const DEFAULT_TABLE_QUERY_OPTIONS = {
  pagination: true,
  filters: true,
  sorts: true,
} as const;

export const QUERY_KEYS = {
  account: {
    myProfile: ["myProfile"] as const,
    notifications: ["notifications"] as const,
    notificationsAll: ["notificationsAll"] as const,
  },
  rd: {
    collections: ["collections"] as const,
    collectionDetail: ["collectionDetail"] as const,
    collectionExport: ["collectionExport"] as const,
    collectionCreateContext: ["collectionCreateContext"] as const,
    collectionUpdateContext: ["collectionUpdateContext"] as const,

    drafts: ["drafts"] as const,
    draftDetail: ["draftDetail"] as const,
    draftExport: ["draftExport"] as const,
    draftCreateContext: ["draftCreateContext"] as const,
    draftUpdateContext: ["draftUpdateContext"] as const,

    sketches: ["sketches"] as const,
    sketchDetail: ["sketchDetail"] as const,
    sketchExport: ["sketchExport"] as const,
    sketchCreateContext: ["sketchCreateContext"] as const,
    sketchUpdateContext: ["sketchUpdateContext"] as const,
  },
  tag: {
    fabrics: ["fabrics"] as const,
    fabricDetail: ["fabricDetail"] as const,
    fabricExport: ["fabricExport"] as const,
    fabricCreateContext: ["fabricCreateContext"] as const,
    fabricUpdateContext: ["fabricUpdateContext"] as const,
  },
  inventory: {
    warehouses: ["warehouses"] as const,
    warehouseDetail: ["warehouseDetail"] as const,
    warehouseCreateContext: ["warehouseCreateContext"] as const,
    warehouseUpdateContext: ["warehouseUpdateContext"] as const,

    items: ["items"] as const,
    itemDetail: ["itemDetail"] as const,
    itemUpdateContext: ["itemUpdateContext"] as const,
    itemExport: ["itemExport"] as const,
  },
  accounting: {
    invoices: ["invoices"] as const,
    invoiceDetail: ["invoiceDetail"] as const,
    invoiceExport: ["invoiceExport"] as const,

    uncs: ["uncs"] as const,
    uncDetail: ["uncDetail"] as const,
    uncExport: ["uncExport"] as const,
  },
  system: {
    users: ["users"] as const,
    userDetail: ["userDetail"] as const,
    userExport: ["userExport"] as const,
    userCreateContext: ["userCreateContext"] as const,
    userUpdateContext: ["userUpdateContext"] as const,

    departments: ["departments"] as const,
    departmentDetail: ["departmentDetail"] as const,
    departmentExport: ["departmentExport"] as const,
    departmentCreateContext: ["departmentCreateContext"] as const,
    departmentUpdateContext: ["departmentUpdateContext"] as const,

    permissions: ["permissions"] as const,
    permissionDetail: ["permissionDetail"] as const,

    roles: ["roles"] as const,
  },
  application: {
    applications: ["applications"] as const,
    applicationDetail: ["applicationDetail"] as const,
    applicationExport: ["applicationExport"] as const,

    proposals: ["proposals"] as const,
    proposalDetail: ["proposalDetail"] as const,
    proposalExport: ["proposalExport"] as const,

    qcs: ["qcs"] as const,
    qcCreateContext: ["qcCreateContext"] as const,
    qcUpdateContext: ["qcUpdateContext"] as const,
    qcDetail: ["qcDetail"] as const,
    createQcSoftGrnDetail: ["createQcSoftGrnDetail"] as const,
    hardGrns: ["hardGrns"] as const,
    hardGrnCreateContext: ["hardGrnCreateContext"] as const,
    hardGrnUpdateContext: ["hardGrnUpdateContext"] as const,
    hardGrnDetail: ["hardGrnDetail"] as const,
    createHardGrnSoftGrnDetail: ["createHardGrnSoftGrnDetail"] as const,
    replacementOrders: ["replacementOrders"] as const,
    replacementOrderCreateContext: ["replacementOrderCreateContext"] as const,
    replacementOrderUpdateContext: ["replacementOrderUpdateContext"] as const,
    replacementOrderDetail: ["replacementOrderDetail"] as const,
    createReplacementOrderSoftGrnDetail: [
      "createReplacementOrderSoftGrnDetail",
    ] as const,

    records: ["records"] as const,
    recordDetail: ["recordDetail"] as const,
    recordExport: ["recordExport"] as const,
    recordCreateContext: ["recordCreateContext"] as const,
    recordCreateOutboundNoteDetail: ["recordCreateOutboundNoteDetail"] as const,
    recordCreateSketchDetail: ["recordCreateSketchDetail"] as const,
    recordCreateVendorDetail: ["recordCreateVendorDetail"] as const,

    softGrns: ["softGrns"] as const,
    softGrnDetail: ["softGrnDetail"] as const,
    softGrnCreateContext: ["softGrnCreateContext"] as const,
    softGrnUpdateContext: ["softGrnUpdateContext"] as const,
    softGrnCreateSketchDetail: ["softGrnCreateSketchDetail"] as const,

    outboundNotes: ["outboundNotes"] as const,
    outboundNoteCreateContext: ["outboundNoteCreateContext"] as const,
    outboundNoteUpdateContext: ["outboundNoteUpdateContext"] as const,
    outboundNoteDetail: ["outboundNoteDetail"] as const,
    createOutboundNoteFormHardGrnDetail: [
      "createOutboundNoteFormHardGrnDetail",
    ] as const,
    createOutboundNoteFormQcDetail: ["createOutboundNoteFormQcDetail"] as const,
    createOutboundNoteFormSketchDetail: [
      "createOutboundNoteFormSketchDetail",
    ] as const,
    updateOutboundNoteFormHardGrnDetail: [
      "updateOutboundNoteFormHardGrnDetail",
    ] as const,
    updateOutboundNoteFormQcDetail: ["updateOutboundNoteFormQcDetail"] as const,
    updateOutboundNoteFormSketchDetail: [
      "updateOutboundNoteFormSketchDetail",
    ] as const,
  },
  planning: {
    plans: ["plans"] as const,
    planDetail: ["planDetail"] as const,
    planCreateContext: ["planCreateContext"] as const,
    planExport: ["planExport"] as const,
    projects: ["projects"] as const,
    projectDetail: ["projectDetail"] as const,
    projectExport: ["projectExport"] as const,
    projectCreateContext: ["projectCreateContext"] as const,
    projectUpdateContext: ["projectUpdateContext"] as const,
  },

  vendor: {
    vendors: ["vendors"] as const,
    vendorDetail: ["vendorDetail"] as const,
    vendorExport: ["vendorExport"] as const,
    vendorCreateContext: ["vendorCreateContext"] as const,
    vendorUpdateContext: ["vendorUpdateContext"] as const,
  },
};
