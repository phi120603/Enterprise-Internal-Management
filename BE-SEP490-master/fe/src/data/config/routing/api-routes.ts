const AUTH_API_ROOT = "/api/auth";
//const TAG_ROOT = "/tag";
const INVENTORY_ROOT = "/inventory";
const ACCOUNTING_ROOT = "/accounting";
const DEPARTMENT_ROOT = "/departments";
const EMPLOYEE_ROOT = "/users";
const BOD_ROOT = "/bod";
const VENDOR_ROOT = "/vendors";
const APPLICATION_ROOT = "/applications";
const PLANNING_ROOT = "/plans";
const PERMISSION_ROOT = "/permissions";
const ROLE_ROOT = "/roles";

const NOTIFICATION_ROOT = `${AUTH_API_ROOT}/notifications`;
const DRAWING_API_ROOT = `${AUTH_API_ROOT}/drawings`;
const INVENTORY_API_ROOT = `${AUTH_API_ROOT}${INVENTORY_ROOT}`;
const ACCOUNTING_API_ROOT = `${AUTH_API_ROOT}${ACCOUNTING_ROOT}`;
const UNC_API_ROOT = `${AUTH_API_ROOT}${ACCOUNTING_ROOT}`;
const EMPLOYEE_API_ROOT = `${AUTH_API_ROOT}${EMPLOYEE_ROOT}`;
const DEPARTMENT_API_ROOT = `${AUTH_API_ROOT}${DEPARTMENT_ROOT}`;
const VENDOR_API_ROOT = `${AUTH_API_ROOT}${BOD_ROOT}${VENDOR_ROOT}`;
//const TAG_API_ROOT = `${AUTH_API_ROOT}${TAG_ROOT}`;
const APPLICATION_API_ROOT = `${AUTH_API_ROOT}${APPLICATION_ROOT}`;
const HOD_API_ROOT = `${AUTH_API_ROOT}/approval`;
const PLANNING_API_ROOT = `${AUTH_API_ROOT}${PLANNING_ROOT}`;
const PERMISSION_API_ROOT = `${AUTH_API_ROOT}${PERMISSION_ROOT}`;
const ROLE_API_ROOT = `${AUTH_API_ROOT}${ROLE_ROOT}`;

/** Record APIs; list + export: GET /api/auth/records */
const RECORDS_API_ROOT = `${AUTH_API_ROOT}/records`;

export const API_ROUTES = {
  auth: {
    login: `${AUTH_API_ROOT}`,
    forgotPassword: `${EMPLOYEE_API_ROOT}/forgot-password`,
    resetPassword: `${EMPLOYEE_API_ROOT}/reset-password`,
    changePassword: `${EMPLOYEE_API_ROOT}/change-password`,
    logout: `${AUTH_API_ROOT}/logout`,
  },

  profile: {
    me: `${EMPLOYEE_API_ROOT}/me`,
    updateMe: `${EMPLOYEE_API_ROOT}/me`,
  },

  notification: {
    notifications: `${NOTIFICATION_ROOT}`,
    notificationsUnread: `${NOTIFICATION_ROOT}/unread`,
    markAsRead: (id: string | number) => `${NOTIFICATION_ROOT}/read/${id}`,
    markAllAsRead: `${NOTIFICATION_ROOT}/readall`,
    createAll: `${NOTIFICATION_ROOT}/createall`,
  },

  rd: {
    collections: `${DRAWING_API_ROOT}/alldrawing`,
    createCollection: `${DRAWING_API_ROOT}/createdrawing`,

    bulkCreateCollection: `${DRAWING_API_ROOT}/createdrawing`,
    updateCollection: (id: string | number) =>
      `${DRAWING_API_ROOT}/drawing/${id}/update`,
    collectionDetail: (id: string | number) =>
      `${DRAWING_API_ROOT}/drawing/${id}`,

    drafts: `${DRAWING_API_ROOT}/alldraft`,
    createDraft: `${DRAWING_API_ROOT}/createdraft`,
    updateDraft: (id: string | number) =>
      `${DRAWING_API_ROOT}/draft/${id}/update`,
    draftDetail: (id: string | number) => `${DRAWING_API_ROOT}/draft/${id}`,

    sketches: `${DRAWING_API_ROOT}/alltechnical`,
    createSketch: `${DRAWING_API_ROOT}/createtechnical`,
    bulkCreateSketch: `${DRAWING_API_ROOT}/createtechnical`,
    updateSketch: (id: string | number) =>
      `${DRAWING_API_ROOT}/technical/${id}/update`,
    sketchDetail: (id: string | number) =>
      `${DRAWING_API_ROOT}/technical/${id}`,
  },

  tag: {
    fabrics: `${DRAWING_API_ROOT}/allfabric`,
    createFabric: `${DRAWING_API_ROOT}/fabric-categories`,
    bulkCreateFabric: `${DRAWING_API_ROOT}/fabric-categories`,
    updateFabric: (id: string | number) =>
      `${DRAWING_API_ROOT}/category/${id}/update`,
    fabricDetail: (id: string | number) => `${DRAWING_API_ROOT}/category/${id}`,
  },

  inventory: {
    warehouses: `${INVENTORY_API_ROOT}/allwarehouse`,
    createWarehouse: `${INVENTORY_API_ROOT}/createwarehouse`,
    updateWarehouse: (id: string | number) =>
      `${INVENTORY_API_ROOT}/updatewarehouse/${id}`,
    warehouseDetail: (id: string | number) =>
      `${INVENTORY_API_ROOT}/warehouse/${id}`,

    items: `${INVENTORY_API_ROOT}/allitem`,
    updateItem: (id: string | number) =>
      `${INVENTORY_API_ROOT}/item/${id}/update`,
    itemDetail: (id: string | number) => `${INVENTORY_API_ROOT}/item/${id}`,
  },

  system: {
    employees: `${EMPLOYEE_API_ROOT}/all_users`,
    createManager: `${EMPLOYEE_API_ROOT}/create_manager`,
    createStaff: `${HOD_API_ROOT}/create_staff`,
    updateEmployee: (id: string | number) =>
      `${EMPLOYEE_API_ROOT}/${id}/update`,
    employeeDetail: (id: string | number) => `${EMPLOYEE_API_ROOT}/${id}`,

    departments: `${DEPARTMENT_API_ROOT}/all_departments`,
    createDepartment: `${DEPARTMENT_API_ROOT}/create`,
    updateDepartment: (id: string | number) =>
      `${DEPARTMENT_API_ROOT}/${id}/update`,
    departmentDetail: (id: string | number) => `${DEPARTMENT_API_ROOT}/${id}`,

    roles: `${ROLE_API_ROOT}`,

    permissions: `${PERMISSION_API_ROOT}`,
    permissionDetail: (id: string | number) => `${PERMISSION_API_ROOT}/${id}`,
    updatePermission: (id: string | number) => `${PERMISSION_API_ROOT}/${id}`,
  },

  application: {
    applications: `${APPLICATION_API_ROOT}/allapplication`,

    proposals: `${APPLICATION_API_ROOT}/allproposal`,
    proposalDetail: (id: string | number) =>
      `${APPLICATION_API_ROOT}/proposal/${id}`,
    proposalDetailByApplicationId: (id: string | number) =>
      `${APPLICATION_API_ROOT}/proposal/application/${id}`,
    approveProposal: (id: string | number) =>
      `${APPLICATION_API_ROOT}/proposal/${id}/approve`,
    rejectProposal: (id: string | number) =>
      `${APPLICATION_API_ROOT}/proposal/${id}/reject`,

    records: RECORDS_API_ROOT,
    createRecord: `${RECORDS_API_ROOT}/create`,
    createRecordFormOutboundNoteDetail: (id: string | number) =>
      `${RECORDS_API_ROOT}/create/outboundnote/${id}`,
    createRecordFormSketchDetail: (id: string | number) =>
      `${RECORDS_API_ROOT}/create/sketch/${id}`,
    createRecordFormVendorDetail: (id: string | number) =>
      `${RECORDS_API_ROOT}/create/vendor/${id}`,
    recordDetail: (id: string | number) => `${RECORDS_API_ROOT}/${id}`,
    recordDetailByApplicationId: (id: string | number) =>
      `${RECORDS_API_ROOT}/application/${id}`,
    approveRecord: (id: string | number) => `${RECORDS_API_ROOT}/${id}/approve`,
    rejectRecord: (id: string | number) => `${RECORDS_API_ROOT}/${id}/reject`,

    softGrns: `${INVENTORY_API_ROOT}/allsoftgrn`,
    createSoftGrn: `${INVENTORY_API_ROOT}/createsoftgrn`,
    createSoftGrnFormSketchDetail: (id: string | number) =>
      `${INVENTORY_API_ROOT}/createsoftgrn/sketch/${id}`,
    updateSoftGrn: (id: string | number) =>
      `${INVENTORY_API_ROOT}/softgrn/${id}/update`,
    softGrnDetail: (id: string | number) =>
      `${INVENTORY_API_ROOT}/softgrn/${id}`,
    softGrnDetailByApplicationId: (id: string | number) =>
      `${INVENTORY_API_ROOT}/softgrn/application/${id}`,
    approveSoftGrn: (id: string | number) =>
      `${INVENTORY_API_ROOT}/softgrn/${id}/approve`,
    rejectSoftGrn: (id: string | number) =>
      `${INVENTORY_API_ROOT}/softgrn/${id}/reject`,

    qcs: `${APPLICATION_API_ROOT}/allqc`,
    createQc: `${APPLICATION_API_ROOT}/createqc`,
    createQcSoftGrnDetail: (id: string | number) =>
      `${APPLICATION_API_ROOT}/createqc/softgrn/${id}`,
    updateQc: (id: string | number) =>
      `${APPLICATION_API_ROOT}/qc/${id}/update`,
    qcDetail: (id: string | number) => `${APPLICATION_API_ROOT}/qc/${id}`,
    qcDetailByApplicationId: (id: string | number) =>
      `${APPLICATION_API_ROOT}/qc/application/${id}`,
    approveQc: (id: string | number) =>
      `${APPLICATION_API_ROOT}/qc/${id}/approve`,
    rejectQc: (id: string | number) =>
      `${APPLICATION_API_ROOT}/qc/${id}/reject`,

    replacementOrders: `${APPLICATION_API_ROOT}/allreplacementorder`,
    createReplacementOrder: `${APPLICATION_API_ROOT}/createreplacementorder`,
    createReplacementOrderSoftGrnDetail: (id: string | number) =>
      `${APPLICATION_API_ROOT}/createreplacementorder/softgrn/${id}`,
    updateReplacementOrder: (id: string | number) =>
      `${APPLICATION_API_ROOT}/replacementorder/${id}/update`,
    replacementOrderDetail: (id: string | number) =>
      `${APPLICATION_API_ROOT}/replacementorder/${id}`,
    replacementOrderDetailByApplicationId: (id: string | number) =>
      `${APPLICATION_API_ROOT}/replacementorder/application/${id}`,
    approveReplacementOrder: (id: string | number) =>
      `${APPLICATION_API_ROOT}/replacementorder/${id}/approve`,
    rejectReplacementOrder: (id: string | number) =>
      `${APPLICATION_API_ROOT}/replacementorder/${id}/reject`,

    hardGrns: `${APPLICATION_API_ROOT}/allhardgrn`,
    createHardGrn: `${APPLICATION_API_ROOT}/createhardgrn`,
    createHardGrnSoftGrnDetail: (id: string | number) =>
      `${APPLICATION_API_ROOT}/createhardgrn/softgrn/${id}`,
    updateHardGrn: (id: string | number) =>
      `${APPLICATION_API_ROOT}/hardgrn/${id}/update`,
    hardGrnDetail: (id: string | number) =>
      `${APPLICATION_API_ROOT}/hardgrn/${id}`,
    hardGrnDetailByApplicationId: (id: string | number) =>
      `${APPLICATION_API_ROOT}/hardgrn/application/${id}`,
    approveHardGrn: (id: string | number) =>
      `${APPLICATION_API_ROOT}/hardgrn/${id}/approve`,
    rejectHardGrn: (id: string | number) =>
      `${APPLICATION_API_ROOT}/hardgrn/${id}/reject`,

    outboundNotes: `${APPLICATION_API_ROOT}/alloutboundnote`,
    createOutboundNote: `${APPLICATION_API_ROOT}/createoutboundnote`,
    updateOutboundNote: (id: string | number) =>
      `${APPLICATION_API_ROOT}/outboundnote/${id}/update`,
    createOutboundNoteFormHardGrnDetail: (id: string | number) =>
      `${APPLICATION_API_ROOT}/createoutboundnote/hardgrn/${id}`,
    createOutboundNoteFormQcDetail: (id: string | number) =>
      `${APPLICATION_API_ROOT}/createoutboundnote/qc/${id}`,
    createOutboundNoteFormSketchDetail: (id: string | number) =>
      `${APPLICATION_API_ROOT}/createoutboundnote/technical/${id}`,
    updateOutboundNoteFormHardGrnDetail: (id: string | number) =>
      `${APPLICATION_API_ROOT}/updateoutboundnote/hardgrn/${id}`,
    updateOutboundNoteFormQcDetail: (id: string | number) =>
      `${APPLICATION_API_ROOT}/updateoutboundnote/qc/${id}`,
    updateOutboundNoteFormSketchDetail: (id: string | number) =>
      `${APPLICATION_API_ROOT}/updateoutboundnote/technical/${id}`,
    outboundNoteDetail: (id: string | number) =>
      `${APPLICATION_API_ROOT}/outboundnote/${id}`,
    outboundNoteDetailByApplicationId: (id: string | number) =>
      `${APPLICATION_API_ROOT}/outboundnote/application/${id}`,
    approveOutboundNote: (id: string | number) =>
      `${APPLICATION_API_ROOT}/outboundnote/${id}/approve`,
    rejectOutboundNote: (id: string | number) =>
      `${APPLICATION_API_ROOT}/outboundnote/${id}/reject`,
  },

  planning: {
    projects: `${PLANNING_API_ROOT}/allProject`,
    createProject: `${PLANNING_API_ROOT}/createproject`,
    updateProject: (id: string | number) =>
      `${PLANNING_API_ROOT}/project/${id}/update`,
    projectDetail: (id: string | number) =>
      `${PLANNING_API_ROOT}/project/${id}`,

    plans: `${PLANNING_API_ROOT}/allPlan`,
    createPlan: `${PLANNING_API_ROOT}/createplan`,
    updatePlan: (id: string | number) => `${PLANNING_API_ROOT}/plan/${id}`,
    planDetail: (id: string | number) => `${PLANNING_API_ROOT}/${id}`,

    createPhase: `${PLANNING_API_ROOT}/phases`,
    updatePhase: (id: string | number) => `${PLANNING_API_ROOT}/phase/${id}`,
    phaseDetail: (id: string | number) => `${PLANNING_API_ROOT}/phases/${id}`,

    createTask: `${PLANNING_API_ROOT}/tasks`,
    updateTask: (id: string | number) => `${PLANNING_API_ROOT}/task/${id}`,
    taskAssignableEmployees: `${PLANNING_API_ROOT}/tasks/assignable-users`,

    createExecution: `${PLANNING_API_ROOT}/executions`,
    updateProductivity: (id: string | number) =>
      `${PLANNING_API_ROOT}/productivity/${id}`,
  },

  vendor: {
    vendors: `${VENDOR_API_ROOT}`,
    createVendor: `${VENDOR_API_ROOT}/createvendor`,
    updateVendor: (id: string | number) => `${VENDOR_API_ROOT}/${id}/update`,
    vendorDetail: (id: string | number) => `${VENDOR_API_ROOT}/${id}`,
  },

  // UNUSED AND LEGACY ENDPOINTS - TO BE REMOVED OR IMPLEMENTED IN THE FUTURE
  accounting: {
    invoices: `${ACCOUNTING_API_ROOT}/allinvoice`,
    createInvoice: `${ACCOUNTING_API_ROOT}/createinvoice`,
    updateInvoice: (id: string | number) =>
      `${ACCOUNTING_API_ROOT}/updateinvoice/${id}`,
    invoiceDetail: (id: string | number) =>
      `${ACCOUNTING_API_ROOT}/invoice/${id}`,

    uncs: `${UNC_API_ROOT}/uncs`,
    createUnc: `${UNC_API_ROOT}/createunc`,
    updateUnc: (id: string | number) => `${UNC_API_ROOT}/updateunc/${id}`,
    uncDetail: (id: string | number) => `${UNC_API_ROOT}/unc/${id}`,
  },
} as const;
