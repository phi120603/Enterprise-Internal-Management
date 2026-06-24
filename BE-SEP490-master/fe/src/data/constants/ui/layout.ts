import { TEXT_SIZES, TEXT_WEIGHTS } from "@/components/typography/text";

export const TABLE_TYPOGRAPHY = {
  header: {
    level: 6 as const,
    weight: TEXT_WEIGHTS.semibold,
  },
  cell: {
    size: TEXT_SIZES.sm,
    weight: TEXT_WEIGHTS.regular,
  },
  cellStrong: {
    size: TEXT_SIZES.sm,
    weight: TEXT_WEIGHTS.medium,
  },
} as const;

export const TABLE_COLUMN_MIN_WIDTH = {
  common: {
    index: 70,
    indexCompact: 60,
    action: 120,
    actionWide: 140,
    actionXWide: 150,
    type: 160,
    status: 160,
    date: 160,
    updatedAt: 160,
    id: 120,
    code: 140,
    amount: 140,
    orderCode: 100,
    dueDate: 150,
    image: 80,
    imageCell: 100,
  },
  system: {
    user: {
      name: 200,
      department: 180,
      role: 180,
      status: 140,
    },
    department: {
      name: 220,
      status: 140,
    },
  },
  rd: {
    draft: {
      name: 280,
      status: 160,
      createBy: 160,
      updateAt: 160,
    },
    sketch: {
      name: 240,
      type: 160,
      qualify: 240,
      draftId: 240,
      note: 240,
      status: 160,
      versionNo: 100,
      updateAt: 160,
      createBy: 160,
    },
    collection: {
      name: 240,
    },
  },
  tag: {
    fabric: {
      name: 220,
      code: 140,
      material: 140,
    },
  },
  application: {
    application: {
      title: 240,
      creator: 160,
      type: 160,
      status: 160,
      createdAt: 160,
      approvalStep: 120,
    },
    proposal: {
      title: 240,
      creator: 160,
      type: 120,
      status: 160,
      createdAt: 160,
      approvalStep: 120,
    },
    qc: {
      title: 240,
      createdBy: 160,
      createdAt: 160,
      status: 160,
      approvalStep: 120,
    },
    hardGrn: {
      title: 240,
      record: 180,
      itemCategory: 160,
      createdBy: 160,
      createdAt: 160,
      status: 160,
      approvalStep: 120,
    },
    outboundNote: {
      title: 240,
      itemCategory: 160,
      createdBy: 160,
      createdAt: 160,
      status: 160,
      approvalStep: 120,
    },
    replacementOrder: {
      title: 240,
      createdBy: 160,
      createdAt: 160,
      status: 160,
      approvalStep: 120,
    },
    record: {
      title: 260,
      creatorName: 160,
      applicationCreatedAt: 160,
      type: 120,
      itemCategory: 160,
      vendorName: 220,
      status: 160,
      approvalStep: 120,
    },
  },
  accounting: {
    unc: {
      code: 140,
      createdAt: 140,
      amount: 140,
      processedDate: 140,
    },
    invoice: {
      partnerName: 140,
      orderCode: 100,
      amount: 140,
      status: 160,
      dueDate: 150,
    },
  },
  planning: {
    project: {
      name: 260,
      description: 320,
      planCount: 120,
      createdTime: 180,
    },
    plan: {
      name: 260,
      createdTime: 180,
      status: 160,
      type: 140,
      progress: 120,
    },
    phase: {
      name: 260,
      status: 160,
      taskCount: 140,
    },
    task: {
      name: 260,
    },
    execution: {
      name: 220,
      createdTime: 180,
      status: 160,
      progress: 120,
      actualValue: 160,
      actualQuantity: 160,
      actualStartDate: 180,
      actualDueDate: 180,
      assignee: 180,
      note: 280,
    },
  },
  record: {
    qttu: {
      name: 260,
    },
    contract: {
      name: 260,
    },
  },
  inventory: {
    warehouse: {
      name: 220,
      description: 320,
      createdAt: 160,
    },
    item: {
      code: 160,
      name: 220,
      skuCode: 160,
      warehouseName: 220,
      quantity: 120,
      sampleQuantity: 160,
      weightedAverage: 180,
      itemCategory: 140,
      itemStatus: 140,
      lastUpdatedAt: 160,
    },
    vendorSource: {
      vendorName: 200,
      vendorType: 160,
      price: 160,
      importedQuantity: 160,
      deliveryDate: 160,
    },
    itemOutbound: {
      outboundNoteTitle: 240,
      exportQuantity: 160,
      createdAt: 160,
    },
  },

  bod: {
    vendor: {
      name: 220,
      type: 160,
      phone: 160,
      address: 240,
      status: 140,
      createdAt: 160,
    },
    vendorItemSource: {
      itemCode: 160,
      itemName: 220,
      itemSkuCode: 160,
      price: 160,
      importedQuantity: 160,
      deliveryDate: 160,
    },
    vendorRecord: {
      recordTitle: 260,
      recordType: 160,
      recordApplicationStatus: 180,
      recordCreatedAt: 160,
    },
  },
} as const;

export const BREAKPOINTS = {
  xs: 480,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;

export const BREAKPOINT_TRIGGERS: Record<string, keyof typeof BREAKPOINTS> = {
  /** Breakpoint below which list pages switch from table to card view. */
  listCardView: "sm",
  /** Breakpoint below which the inventory item list page switches from table to card view. */
  itemListCardView: "2xl",
  /** Breakpoint below which the application record list page switches from table to card view. */
  recordListCardView: "2xl",
  /** Breakpoint below which detail-page sublists switch from table to card view. */
  detailSubListCardView: "2xl",
  /** Breakpoint below which action buttons collapse to icon-only mode. */
  iconButton: "xs",
  /** Breakpoint below which bulk-create pages collapse buttons to icon-only and switch to card view. */
  bulkCreateIconButton: "sm",
  /** Breakpoint below which bulk-create pages switch from table to card view. */
  bulkCreateCardView: "2xl",
  /** Breakpoint below which task detail cards switch from accordion to modal. */
  taskDetailModal: "lg",
  /** Breakpoint below which setting form fields switch from label-left to label-above. */
  settingLabelLeft: "md",
  /** Breakpoint below which modals should be displayed in fullscreen mode. */
  modalFullScreen: "md",
  /** Breakpoint below which the plan list page switches from table to card view. */
  planListCardView: "2xl",
} as const;

export const HEIGHT_BREAKPOINTS = {
  xs: 320,
  sm: 400,
  md: 500,
  lg: 600,
  xl: 768,
} as const;

export const HEIGHT_BREAKPOINT_TRIGGERS: Record<
  string,
  keyof typeof HEIGHT_BREAKPOINTS
> = {
  /** Height equivalent for list pages switching to card view (landscape phone). */
  listCardView: "sm",
  /** Height equivalent for action buttons collapsing to icon-only (landscape phone). */
  iconButton: "sm",
  /** Height equivalent for bulk-create pages collapsing buttons and switching to card view. */
  bulkCreateIconButton: "sm",
  /** Height equivalent for bulk-create pages switching from table to card view. */
  bulkCreateCardView: "sm",
  /** Height equivalent for setting form fields switching from label-left to label-above. */
  settingLabelLeft: "sm",
} as const;

export const SCROLL_THRESHOLDS: Partial<
  Record<keyof typeof BREAKPOINTS, number>
> = {
  xs: 80,
  sm: 160,
  md: 200,
  lg: 320,
  xl: 480,
  "2xl": 600,
} as const;

export const SCROLL_MIN_HEIGHT = 300;

export const FABRIC_CATEGORY_DRAFT_CARD_PREVIEW_COUNT = 2;

export const CARD_CAROUSEL = {
  itemWidth: {
    xs: 160,
    sm: 260,
    md: 280,
    lg: 220,
    xl: 240,
    default: 340,
  },
  gap: {
    xs: 32,
    sm: 32,
    md: 32,
    lg: 32,
    xl: 48,
    default: 48,
  },
} as const;
