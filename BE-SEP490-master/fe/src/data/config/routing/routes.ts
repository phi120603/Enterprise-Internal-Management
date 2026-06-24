import { translateKey } from "@/lib/i18n";
import { LOCALE_KEYS } from "@/locales";

const RD_ROOT = "/rd";
const FABRIC_CATEGORY_ROOT = "/fabric-category";
const INVENTORY_ROOT = "/inventory";
const ACCOUNTING_ROOT = "/accounting";
const SYSTEM_ROOT = "/system";
//const BOD_ROOT = "/bod";
const APPLICATION_ROOT = "/application";
const PLANNING_ROOT = `/plan`;
const PROJECT_ROOT = `/project`;

const ROUTES_KEYS = LOCALE_KEYS.routes;

export const ROUTES = {
  login: {
    path: "/login",
    title: translateKey(ROUTES_KEYS.login),
  },

  forgotPassword: {
    path: "/forgot-password",
    title: translateKey(ROUTES_KEYS.forgotPassword),
  },

  resetPassword: {
    path: "/reset-password",
    title: translateKey(ROUTES_KEYS.resetPassword),
  },

  home: {
    path: "/",
    title: translateKey(ROUTES_KEYS.home),
  },

  profile: {
    path: "/profile",
    title: translateKey(ROUTES_KEYS.profile),
  },

  notifications: {
    path: "/notifications",
    title: translateKey(ROUTES_KEYS.notifications),
  },

  setting: {
    path: "/setting",
    title: translateKey(ROUTES_KEYS.setting),
  },

  unauthorized: {
    path: "/unauthorized",
    title: translateKey(ROUTES_KEYS.unauthorized),
  },

  notFound: {
    path: "*",
    title: translateKey(ROUTES_KEYS.notFound),
  },

  dev: {
    path: "/dev",
    title: translateKey(ROUTES_KEYS.dev),
  },

  rd: {
    root: {
      path: RD_ROOT,
    },

    collections: {
      path: `${RD_ROOT}/collections`,
      title: translateKey(ROUTES_KEYS.rd.collections),
    },

    collectionDetail: {
      path: `${RD_ROOT}/collection/:id`,
      to: (id: string | number) => `${RD_ROOT}/collection/${id}`,
      title: translateKey(ROUTES_KEYS.rd.collectionDetail),
    },

    createCollection: {
      path: `${RD_ROOT}/collection/create`,
      title: translateKey(ROUTES_KEYS.rd.createCollection),
    },

    bulkCreateCollection: {
      path: `${RD_ROOT}/collection/bulk-create`,
      title: translateKey(ROUTES_KEYS.rd.bulkCreateCollection),
    },

    updateCollection: {
      path: `${RD_ROOT}/collection/:id/update`,
      to: (id: string | number) => `${RD_ROOT}/collection/${id}/update`,
      title: translateKey(ROUTES_KEYS.rd.updateCollection),
    },

    drafts: {
      path: `${RD_ROOT}/drafts`,
      title: translateKey(ROUTES_KEYS.rd.drafts),
    },

    draftDetail: {
      path: `${RD_ROOT}/draft/:id`,
      to: (id: string | number) => `${RD_ROOT}/draft/${id}`,
      title: translateKey(ROUTES_KEYS.rd.draftDetail),
    },

    createDraft: {
      path: `${RD_ROOT}/draft/create`,
      title: translateKey(ROUTES_KEYS.rd.createDraft),
    },

    bulkCreateDraft: {
      path: `${RD_ROOT}/draft/bulk-create`,
      title: translateKey(ROUTES_KEYS.rd.bulkCreateDraft),
    },

    updateDraft: {
      path: `${RD_ROOT}/draft/:id/update`,
      to: (id: string | number) => `${RD_ROOT}/draft/${id}/update`,
      title: translateKey(ROUTES_KEYS.rd.updateDraft),
    },

    sketches: {
      path: `${RD_ROOT}/sketches`,
      title: translateKey(ROUTES_KEYS.rd.sketches),
    },

    sketchDetail: {
      path: `${RD_ROOT}/sketch/:id`,
      to: (id: string | number) => `${RD_ROOT}/sketch/${id}`,
      title: translateKey(ROUTES_KEYS.rd.sketchDetail),
    },

    createSketch: {
      path: `${RD_ROOT}/sketch/create`,
      title: translateKey(ROUTES_KEYS.rd.createSketch),
    },

    bulkCreateSketch: {
      path: `${RD_ROOT}/sketch/bulk-create`,
      title: translateKey(ROUTES_KEYS.rd.bulkCreateSketch),
    },

    updateSketch: {
      path: `${RD_ROOT}/sketch/:id/update`,
      to: (id: string | number) => `${RD_ROOT}/sketch/${id}/update`,
      title: translateKey(ROUTES_KEYS.rd.updateSketch),
    },
  },

  fabricCategory: {
    root: {
      path: FABRIC_CATEGORY_ROOT,
    },

    fabrics: {
      path: `${FABRIC_CATEGORY_ROOT}`,
      title: translateKey(ROUTES_KEYS.fabricCategory.fabrics),
    },

    fabricDetail: {
      path: `${FABRIC_CATEGORY_ROOT}/:id`,
      to: (id: string | number) => `${FABRIC_CATEGORY_ROOT}/${id}`,
      title: translateKey(ROUTES_KEYS.fabricCategory.fabricDetail),
    },

    createFabric: {
      path: `${FABRIC_CATEGORY_ROOT}/create`,
      title: translateKey(ROUTES_KEYS.fabricCategory.createFabric),
    },

    bulkCreateFabric: {
      path: `${FABRIC_CATEGORY_ROOT}/bulk-create`,
      title: translateKey(ROUTES_KEYS.fabricCategory.bulkCreateFabric),
    },

    updateFabric: {
      path: `${FABRIC_CATEGORY_ROOT}/:id/update`,
      to: (id: string | number) => `${FABRIC_CATEGORY_ROOT}/${id}/update`,
      title: translateKey(ROUTES_KEYS.fabricCategory.updateFabric),
    },
  },

  inventory: {
    root: {
      path: INVENTORY_ROOT,
    },

    warehouses: {
      path: `${INVENTORY_ROOT}/warehouses`,
      title: translateKey(ROUTES_KEYS.inventory.warehouses),
    },

    warehouseDetail: {
      path: `${INVENTORY_ROOT}/warehouse/:id`,
      to: (id: string | number) => `${INVENTORY_ROOT}/warehouse/${id}`,
      title: translateKey(ROUTES_KEYS.inventory.warehouseDetail),
    },

    createWarehouse: {
      path: `${INVENTORY_ROOT}/warehouse/create`,
      title: translateKey(ROUTES_KEYS.inventory.createWarehouse),
    },

    updateWarehouse: {
      path: `${INVENTORY_ROOT}/warehouse/:id/update`,
      to: (id: string | number) => `${INVENTORY_ROOT}/warehouse/${id}/update`,
      title: translateKey(ROUTES_KEYS.inventory.updateWarehouse),
    },

    items: {
      path: `${INVENTORY_ROOT}/items`,
      title: translateKey(ROUTES_KEYS.inventory.items),
    },

    itemDetail: {
      path: `${INVENTORY_ROOT}/item/:id`,
      to: (id: string | number) => `${INVENTORY_ROOT}/item/${id}`,
      title: translateKey(ROUTES_KEYS.inventory.itemDetail),
    },

    createItem: {
      path: `${INVENTORY_ROOT}/item/create`,
      title: translateKey(ROUTES_KEYS.inventory.createItem),
    },

    updateItem: {
      path: `${INVENTORY_ROOT}/item/:id/update`,
      to: (id: string | number) => `${INVENTORY_ROOT}/item/${id}/update`,
      title: translateKey(ROUTES_KEYS.inventory.updateItem),
    },
  },

  accounting: {
    root: {
      path: ACCOUNTING_ROOT,
    },

    invoices: {
      path: `${ACCOUNTING_ROOT}/invoices`,
      title: translateKey(ROUTES_KEYS.accounting.invoices),
    },

    invoiceDetail: {
      path: `${ACCOUNTING_ROOT}/invoice/:id`,
      to: (id: string | number) => `${ACCOUNTING_ROOT}/invoice/${id}`,
      title: translateKey(ROUTES_KEYS.accounting.invoiceDetail),
    },

    createInvoice: {
      path: `${ACCOUNTING_ROOT}/invoice/create`,
      title: translateKey(ROUTES_KEYS.accounting.createInvoice),
    },

    updateInvoice: {
      path: `${ACCOUNTING_ROOT}/invoice/:id/update`,
      to: (id: string | number) => `${ACCOUNTING_ROOT}/invoice/${id}/update`,
      title: translateKey(ROUTES_KEYS.accounting.updateInvoice),
    },

    uncs: {
      path: `${ACCOUNTING_ROOT}/uncs`,
      title: translateKey(ROUTES_KEYS.accounting.uncs),
    },

    uncDetail: {
      path: `${ACCOUNTING_ROOT}/unc/:id`,
      to: (id: string | number) => `${ACCOUNTING_ROOT}/unc/${id}`,
      title: translateKey(ROUTES_KEYS.accounting.uncDetail),
    },

    createUnc: {
      path: `${ACCOUNTING_ROOT}/unc/create`,
      title: translateKey(ROUTES_KEYS.accounting.createUnc),
    },

    updateUnc: {
      path: `${ACCOUNTING_ROOT}/unc/:id/update`,
      to: (id: string | number) => `${ACCOUNTING_ROOT}/unc/${id}/update`,
      title: translateKey(ROUTES_KEYS.accounting.updateUnc),
    },
  },

  system: {
    root: {
      path: SYSTEM_ROOT,
    },

    employees: {
      path: `${SYSTEM_ROOT}/employees`,
      title: translateKey(ROUTES_KEYS.system.employees),
    },

    employeeDetail: {
      path: `${SYSTEM_ROOT}/employee/:id`,
      to: (id: string | number) => `${SYSTEM_ROOT}/employee/${id}`,
      title: translateKey(ROUTES_KEYS.system.employeeDetail),
    },

    createEmployee: {
      path: `${SYSTEM_ROOT}/employee/create`,
      title: translateKey(ROUTES_KEYS.system.createEmployee),
    },

    updateEmployee: {
      path: `${SYSTEM_ROOT}/employee/:id/update`,
      to: (id: string | number) => `${SYSTEM_ROOT}/employee/${id}/update`,
      title: translateKey(ROUTES_KEYS.system.updateEmployee),
    },

    departments: {
      path: `${SYSTEM_ROOT}/departments`,
      title: translateKey(ROUTES_KEYS.system.departments),
    },

    createDepartment: {
      path: `${SYSTEM_ROOT}/department/create`,
      title: translateKey(ROUTES_KEYS.system.createDepartment),
    },

    departmentDetail: {
      path: `${SYSTEM_ROOT}/department/:id`,
      to: (id: string | number) => `${SYSTEM_ROOT}/department/${id}`,
      title: translateKey(ROUTES_KEYS.system.departmentDetail),
    },

    updateDepartment: {
      path: `${SYSTEM_ROOT}/department/:id/update`,
      to: (id: string | number) => `${SYSTEM_ROOT}/department/${id}/update`,
      title: translateKey(ROUTES_KEYS.system.updateDepartment),
    },

    vendors: {
      path: `${SYSTEM_ROOT}/vendors`,
      title: translateKey(ROUTES_KEYS.system.vendors),
    },

    vendorDetail: {
      path: `${SYSTEM_ROOT}/vendor/:id`,
      to: (id: string | number) => `${SYSTEM_ROOT}/vendor/${id}`,
      title: translateKey(ROUTES_KEYS.system.vendorDetail),
    },

    createVendor: {
      path: `${SYSTEM_ROOT}/vendor/create`,
      title: translateKey(ROUTES_KEYS.system.createVendor),
    },

    updateVendor: {
      path: `${SYSTEM_ROOT}/vendor/:id/update`,
      to: (id: string | number) => `${SYSTEM_ROOT}/vendor/${id}/update`,
      title: translateKey(ROUTES_KEYS.system.updateVendor),
    },

    permissions: {
      path: `${SYSTEM_ROOT}/permissions`,
      title: translateKey(ROUTES_KEYS.system.permissions),
    },
  },

  application: {
    root: {
      path: APPLICATION_ROOT,
    },

    applications: {
      path: `${APPLICATION_ROOT}s`,
      title: translateKey(ROUTES_KEYS.application.applications),
    },

    applicationDetail: {
      path: `${APPLICATION_ROOT}/:id`,
      to: (id: string | number) => `${APPLICATION_ROOT}/${id}`,
      title: translateKey(ROUTES_KEYS.application.applicationDetail),
    },

    proposals: {
      path: `${APPLICATION_ROOT}/proposals`,
      title: translateKey(ROUTES_KEYS.application.proposals),
    },

    proposalDetail: {
      path: `${APPLICATION_ROOT}/proposal/:id`,
      to: (id: string | number) => `${APPLICATION_ROOT}/proposal/${id}`,
      title: translateKey(ROUTES_KEYS.application.applicationDetail),
    },

    qcs: {
      path: `${APPLICATION_ROOT}/qcs`,
      title: translateKey(ROUTES_KEYS.application.qcs),
    },

    qcDetail: {
      path: `${APPLICATION_ROOT}/qc/:id`,
      to: (id: string | number) => `${APPLICATION_ROOT}/qc/${id}`,
      title: translateKey(ROUTES_KEYS.application.qcDetail),
    },

    createQc: {
      path: `${APPLICATION_ROOT}/qc/create`,
      title: translateKey(ROUTES_KEYS.application.createQc),
    },

    updateQc: {
      path: `${APPLICATION_ROOT}/qc/:id/update`,
      to: (id: string | number) => `${APPLICATION_ROOT}/qc/${id}/update`,
      title: translateKey(ROUTES_KEYS.application.updateQc),
    },

    hardGrns: {
      path: `${APPLICATION_ROOT}/hard-grns`,
      title: translateKey(ROUTES_KEYS.application.hardGrns),
    },

    hardGrnDetail: {
      path: `${APPLICATION_ROOT}/hard-grn/:id`,
      to: (id: string | number) => `${APPLICATION_ROOT}/hard-grn/${id}`,
      title: translateKey(ROUTES_KEYS.application.hardGrnDetail),
    },

    createHardGrn: {
      path: `${APPLICATION_ROOT}/hard-grn/create`,
      title: translateKey(ROUTES_KEYS.application.createHardGrn),
    },

    updateHardGrn: {
      path: `${APPLICATION_ROOT}/hard-grn/:id/update`,
      to: (id: string | number) => `${APPLICATION_ROOT}/hard-grn/${id}/update`,
      title: translateKey(ROUTES_KEYS.application.updateHardGrn),
    },

    replacementOrders: {
      path: `${APPLICATION_ROOT}/replacement-orders`,
      title: translateKey(ROUTES_KEYS.application.replacementOrders),
    },

    replacementOrderDetail: {
      path: `${APPLICATION_ROOT}/replacement-order/:id`,
      to: (id: string | number) =>
        `${APPLICATION_ROOT}/replacement-order/${id}`,
      title: translateKey(ROUTES_KEYS.application.replacementOrderDetail),
    },

    createReplacementOrder: {
      path: `${APPLICATION_ROOT}/replacement-order/create`,
      title: translateKey(ROUTES_KEYS.application.createReplacementOrder),
    },

    updateReplacementOrder: {
      path: `${APPLICATION_ROOT}/replacement-order/:id/update`,
      to: (id: string | number) =>
        `${APPLICATION_ROOT}/replacement-order/${id}/update`,
      title: translateKey(ROUTES_KEYS.application.updateReplacementOrder),
    },

    records: {
      path: `${APPLICATION_ROOT}/records`,
      title: translateKey(ROUTES_KEYS.application.records),
    },

    recordDetail: {
      path: `${APPLICATION_ROOT}/record/:id`,
      to: (id: string | number) => `${APPLICATION_ROOT}/record/${id}`,
      title: translateKey(ROUTES_KEYS.application.recordDetail),
    },

    createRecord: {
      path: `${APPLICATION_ROOT}/record/create`,
      title: translateKey(ROUTES_KEYS.application.createRecord),
    },

    softGrns: {
      path: `${APPLICATION_ROOT}/soft-grns`,
      title: translateKey(ROUTES_KEYS.application.softGrns),
    },

    softGrnDetail: {
      path: `${APPLICATION_ROOT}/soft-grn/:id`,
      to: (id: string | number) => `${APPLICATION_ROOT}/soft-grn/${id}`,
      title: translateKey(ROUTES_KEYS.application.softGrnDetail),
    },

    createSoftGrn: {
      path: `${APPLICATION_ROOT}/soft-grn/create`,
      title: translateKey(ROUTES_KEYS.application.createSoftGrn),
    },

    updateSoftGrn: {
      path: `${APPLICATION_ROOT}/soft-grn/:id/update`,
      to: (id: string | number) => `${APPLICATION_ROOT}/soft-grn/${id}/update`,
      title: translateKey(ROUTES_KEYS.application.updateSoftGrn),
    },

    outboundNotes: {
      path: `${APPLICATION_ROOT}/outbound-notes`,
      title: translateKey(ROUTES_KEYS.application.outboundNotes),
    },

    outboundNoteDetail: {
      path: `${APPLICATION_ROOT}/outbound-note/:id`,
      to: (id: string | number) => `${APPLICATION_ROOT}/outbound-note/${id}`,
      title: translateKey(ROUTES_KEYS.application.outboundNoteDetail),
    },

    createOutboundNote: {
      path: `${APPLICATION_ROOT}/outbound-note/create`,
      title: translateKey(ROUTES_KEYS.application.createOutboundNote),
    },

    updateOutboundNote: {
      path: `${APPLICATION_ROOT}/outbound-note/:id/update`,
      to: (id: string | number) =>
        `${APPLICATION_ROOT}/outbound-note/${id}/update`,
      title: translateKey(ROUTES_KEYS.application.updateOutboundNote),
    },
  },

  planning: {
    root: {
      path: PLANNING_ROOT,
    },

    plans: {
      path: `${PLANNING_ROOT}s`,
      title: translateKey(ROUTES_KEYS.planning.plans),
    },

    planDetail: {
      path: `${PLANNING_ROOT}/:id`,
      to: (id: string | number) => `${PLANNING_ROOT}/${id}`,
      title: translateKey(ROUTES_KEYS.planning.planDetail),
    },

    createPlan: {
      path: `${PLANNING_ROOT}/create`,
      title: translateKey(ROUTES_KEYS.planning.createPlan),
    },

    updatePlan: {
      path: `${PLANNING_ROOT}/:id/update`,
      to: (id: string | number) => `${PLANNING_ROOT}/${id}/update`,
      title: translateKey(ROUTES_KEYS.planning.updatePlan),
    },

    projects: {
      path: `${PLANNING_ROOT}${PROJECT_ROOT}s`,
      title: translateKey(ROUTES_KEYS.planning.projects),
    },

    projectDetail: {
      path: `${PLANNING_ROOT}${PROJECT_ROOT}/:id`,
      to: (id: string | number) => `${PLANNING_ROOT}${PROJECT_ROOT}/${id}`,
      title: translateKey(ROUTES_KEYS.planning.projectDetail),
    },

    createProject: {
      path: `${PLANNING_ROOT}${PROJECT_ROOT}/create`,
      title: translateKey(ROUTES_KEYS.planning.createProject),
    },

    updateProject: {
      path: `${PLANNING_ROOT}${PROJECT_ROOT}/:id/update`,
      to: (id: string | number) =>
        `${PLANNING_ROOT}${PROJECT_ROOT}/${id}/update`,
      title: translateKey(ROUTES_KEYS.planning.updateProject),
    },
  },
} as const;
