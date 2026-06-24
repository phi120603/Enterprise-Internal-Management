import { ICON_KEYS, type IconKey } from "@/components/ui/icon";
import { ROUTES } from "./routing/routes";
import { LOCALE_KEYS } from "@/locales";
import { type ProfilePerms } from "@/entities/user";

const SIDEBAR_KEYS = LOCALE_KEYS.sidebar;

export const ACTIVE_PREFIXES = {
  rd: {
    collection: "/rd/collection",
    draft: "/rd/draft",
    sketch: "/rd/sketch",
  },

  fabricCategory: {
    fabric: "/fabric-category",
  },

  inventory: {
    warehouse: "/inventory/warehouse",
    item: "/inventory/item",
    softGrn: "/inventory/soft-grn",
  },

  accounting: {
    invoice: "/accounting/invoice",
    unc: "/accounting/unc",
  },

  system: {
    employee: "/system/employee",
    department: "/system/department",
    vendor: "/system/vendor",
    permission: "/system/permission",
  },

  application: {
    application: "/applications",
    proposal: "/application/proposal",
    qc: "/application/qc",
    hardGrn: "/application/hard-grn",
    replacementOrder: "/application/replacement-order",
    record: "/application/record",
    softGrn: "/application/soft-grn",
    outboundNote: "/application/outbound-note",
  },

  planning: ROUTES.planning.root.path,
} as const;

export type SidebarItemConfig = {
  key: string;
  label: string;
  icon?: IconKey;
  path?: string;
  activePrefix?: string;
  permKey?: keyof ProfilePerms;
  children?: SidebarItemConfig[];
};

export const sidebarConfig: SidebarItemConfig[] = [
  {
    key: "home",
    label: SIDEBAR_KEYS.home,
    path: ROUTES.home.path,
    icon: ICON_KEYS.home,
  },

  // Application group (dropdown)
  {
    key: "applicationGroup",
    label: SIDEBAR_KEYS.applicationGroup,
    icon: ICON_KEYS.application,
    children: [
      {
        key: "applicationGroupApprovals",
        label: SIDEBAR_KEYS.applicationApprovals,
        path: ROUTES.application.applications.path,
        activePrefix: ACTIVE_PREFIXES.application.application,
        permKey: "canViewApplicationGroupApplicationsSidebar",
      },
      {
        key: "applicationGroupProposals",
        label: SIDEBAR_KEYS.applicationProposals,
        path: ROUTES.application.proposals.path,
        activePrefix: ACTIVE_PREFIXES.application.proposal,
        permKey: "canViewApplicationGroupProposalsSidebar",
      },
      {
        key: "applicationGroupRecords",
        label: SIDEBAR_KEYS.applicationRecords,
        path: ROUTES.application.records.path,
        activePrefix: ACTIVE_PREFIXES.application.record,
        permKey: "canViewApplicationGroupRecordsSidebar",
      },
      {
        key: "applicationGroupSoftGrns",
        label: SIDEBAR_KEYS.applicationSoftGrns,
        path: ROUTES.application.softGrns.path,
        activePrefix: ACTIVE_PREFIXES.application.softGrn,
        permKey: "canViewApplicationGroupSoftGrnsSidebar",
      },
      {
        key: "applicationGroupQcs",
        label: SIDEBAR_KEYS.applicationQcs,
        path: ROUTES.application.qcs.path,
        activePrefix: ACTIVE_PREFIXES.application.qc,
        permKey: "canViewApplicationGroupQcsSidebar",
      },
      {
        key: "applicationGroupReplacementOrders",
        label: SIDEBAR_KEYS.applicationReplacementOrders,
        path: ROUTES.application.replacementOrders.path,
        activePrefix: ACTIVE_PREFIXES.application.replacementOrder,
        permKey: "canViewApplicationGroupReplacementOrdersSidebar",
      },
      {
        key: "applicationGroupHardGrns",
        label: SIDEBAR_KEYS.applicationHardGrns,
        path: ROUTES.application.hardGrns.path,
        activePrefix: ACTIVE_PREFIXES.application.hardGrn,
        permKey: "canViewApplicationGroupHardGrnsSidebar",
      },
      {
        key: "applicationGroupOutboundNotes",
        label: SIDEBAR_KEYS.applicationOutboundNotes,
        path: ROUTES.application.outboundNotes.path,
        activePrefix: ACTIVE_PREFIXES.application.outboundNote,
        permKey: "canViewApplicationGroupOutboundNotesSidebar",
      },
    ],
  },

  // Planning
  {
    key: "planning",
    label: SIDEBAR_KEYS.planning,
    path: ROUTES.planning.projects.path,
    icon: ICON_KEYS.plan,
    activePrefix: ACTIVE_PREFIXES.planning,
    permKey: "canViewPlanningSidebar",
  },

  // System
  {
    key: "system",
    label: SIDEBAR_KEYS.system,
    icon: ICON_KEYS.system,
    children: [
      {
        key: "systemAccounts",
        label: SIDEBAR_KEYS.systemAccounts,
        path: ROUTES.system.employees.path,
        activePrefix: ACTIVE_PREFIXES.system.employee,
        permKey: "canViewSystemAccountsSidebar",
      },
      {
        key: "systemDepartments",
        label: SIDEBAR_KEYS.systemDepartments,
        path: ROUTES.system.departments.path,
        activePrefix: ACTIVE_PREFIXES.system.department,
        permKey: "canViewSystemDepartmentsSidebar",
      },
      {
        key: "systemVendors",
        label: SIDEBAR_KEYS.systemVendors,
        path: ROUTES.system.vendors.path,
        activePrefix: ACTIVE_PREFIXES.system.vendor,
        permKey: "canViewSystemVendorsSidebar",
      },
      {
        key: "systemPermissions",
        label: SIDEBAR_KEYS.systemPermissions,
        path: ROUTES.system.permissions.path,
        activePrefix: ACTIVE_PREFIXES.system.permission,
        permKey: "canViewSystemPermissionsSidebar",
      },
    ],
  },

  // RD
  {
    key: "rd",
    label: SIDEBAR_KEYS.rd,
    icon: ICON_KEYS.rd,
    children: [
      {
        key: "rd1",
        label: SIDEBAR_KEYS.rdCollections,
        path: ROUTES.rd.collections.path,
        activePrefix: ACTIVE_PREFIXES.rd.collection,
        permKey: "canViewRdCollectionsSidebar",
      },
      {
        key: "rd2",
        label: SIDEBAR_KEYS.rdDrafts,
        path: ROUTES.rd.drafts.path,
        activePrefix: ACTIVE_PREFIXES.rd.draft,
        permKey: "canViewRdDraftsSidebar",
      },
      {
        key: "rd3",
        label: SIDEBAR_KEYS.rdSketches,
        path: ROUTES.rd.sketches.path,
        activePrefix: ACTIVE_PREFIXES.rd.sketch,
        permKey: "canViewRdSketchesSidebar",
      },
      {
        key: "rd4",
        label: SIDEBAR_KEYS.rdFabrics,
        path: ROUTES.fabricCategory.fabrics.path,
        activePrefix: ACTIVE_PREFIXES.fabricCategory.fabric,
        permKey: "canViewRdFabricsSidebar",
      },
    ],
  },

  // Inventory
  {
    key: "inventory",
    label: SIDEBAR_KEYS.inventory,
    icon: ICON_KEYS.inventory,
    children: [
      {
        key: "inventory1",
        label: SIDEBAR_KEYS.inventoryWarehouses,
        path: ROUTES.inventory.warehouses.path,
        activePrefix: ACTIVE_PREFIXES.inventory.warehouse,
        permKey: "canViewInventoryWarehousesSidebar",
      },
      {
        key: "inventoryItems",
        label: SIDEBAR_KEYS.inventoryItems,
        path: ROUTES.inventory.items.path,
        activePrefix: ACTIVE_PREFIXES.inventory.item,
        permKey: "canViewInventoryItemsSidebar",
      },
      {
        key: "inventory2",
        label: SIDEBAR_KEYS.inventoryFabrics,
        path: ROUTES.fabricCategory.fabrics.path,
        activePrefix: ACTIVE_PREFIXES.fabricCategory.fabric,
        permKey: "canViewInventoryFabricsSidebar",
      },
    ],
  },

  // Accounting (temporarily disabled)
  // {
  //   key: "accounting",
  //   label: SIDEBAR_KEYS.accounting,
  //   icon: ICON_KEYS.accounting,
  //   permissions: PERMISSION_PRESETS.ACCOUNTING,
  //   children: [
  //     {
  //       key: "accounting1",
  //       label: SIDEBAR_KEYS.accountingInvoices,
  //       path: ROUTES.accounting.invoices.path,
  //       activePrefix: ACTIVE_PREFIXES.accounting.invoice,
  //       permissions: PERMISSION_PRESETS.ACCOUNTING,
  //     },
  //     {
  //       key: "accounting2",
  //       label: SIDEBAR_KEYS.accountingUncs,
  //       path: ROUTES.accounting.uncs.path,
  //       activePrefix: ACTIVE_PREFIXES.accounting.unc,
  //       permissions: PERMISSION_PRESETS.ACCOUNTING,
  //     },
  //   ],
  // },

  {
    key: "dev",
    label: SIDEBAR_KEYS.dev,
    path: ROUTES.dev.path,
    icon: ICON_KEYS.home,
    permKey: "canViewDevSidebar",
  },
];
