import {
  PROPOSAL_TYPE,
  type ProposalDetailResponseDomain,
  type ProposalTableDomain,
  type ProposalTableResponseDomain,
  type ProposalDetailDomain,
} from "./proposal.model";
import { type ProposalExportDomain } from "./proposal.export";
import { APPLICATION_TYPE, APPLICATION_STATUS } from "../application";
import { APPROVAL_STATUS } from "@/entities/approval";
import { mockDraftDetail } from "@/entities/draft";
import { mockSketchDetail } from "@/entities/sketch";

const MOCK_DRAFT_DETAIL_RESPONSE = {
  draft: mockDraftDetail,
  perms: {
    canUpdateDraft: true,
    canCreateDraft: true,
    canViewSketchDetail: true,
    canCreateTechnicalSketch: true,
  },
} as const;

const MOCK_SKETCH_DETAIL_RESPONSE = {
  sketch: mockSketchDetail,
  perms: {
    canUpdateSketch: true,
    canCreateSketch: true,
    canViewFabricDetail: true,
  },
} as const;

/** Case 1: Step 1 pending — no approvals shown, review shown */
const MOCK_APPLICATION_PROPOSAL_STEP1_PENDING = {
  id: "app-proposal-1",
  title: "Proposal Application",
  createdBy: { userId: "u1", fullName: "john.doe" },
  type: APPLICATION_TYPE.proposal,
  status: APPLICATION_STATUS.pending,
  canUserApprove: true,
  createdAt: "2026-04-10",
  approvals: [{ stepNo: 1, approvalStatus: APPROVAL_STATUS.pending }],
};

/** Case 2: Step 1 approved, step 2 pending — approval section shown, review shown */
const MOCK_APPLICATION_PROPOSAL_STEP2_PENDING = {
  id: "app-proposal-2",
  title: "Proposal Application",
  createdBy: { userId: "u1", fullName: "john.doe" },
  type: APPLICATION_TYPE.proposal,
  status: APPLICATION_STATUS.pending,
  canUserApprove: true,
  createdAt: "2026-04-10",
  approvals: [
    {
      stepNo: 1,
      comment:
        "<p>Mẫu đạt yêu cầu, có thể tiếp tục sang bước duyệt tiếp theo.</p>",
      approvedAt: "2026-04-11T09:30:00Z",
      approvalStatus: APPROVAL_STATUS.approved,
      approvedBy: { userId: "manager-1", fullName: "anna.nguyen" },
    },
    { stepNo: 2, approvalStatus: APPROVAL_STATUS.pending },
  ],
};

/** Case 3: Both steps approved — approval section shown, no review */
const MOCK_APPLICATION_PROPOSAL_ALL_APPROVED = {
  id: "app-proposal-3",
  title: "Proposal Application",
  createdBy: { userId: "u1", fullName: "john.doe" },
  type: APPLICATION_TYPE.proposal,
  status: APPLICATION_STATUS.pending,
  canUserApprove: false,
  createdAt: "2026-04-10",
  approvals: [
    {
      stepNo: 1,
      comment: "<p>Mẫu đạt yêu cầu.</p>",
      approvedAt: "2026-04-11T09:30:00Z",
      approvalStatus: APPROVAL_STATUS.approved,
      approvedBy: { userId: "manager-1", fullName: "anna.nguyen" },
    },
    {
      stepNo: 2,
      comment: "<p>Đã xác nhận, phê duyệt.</p>",
      approvedAt: "2026-04-12T10:00:00Z",
      approvalStatus: APPROVAL_STATUS.approved,
      approvedBy: { userId: "director-1", fullName: "minh.tran" },
    },
  ],
};

/** Case 4: Step 1 approved, step 2 rejected — approval section shown, no review */
const MOCK_APPLICATION_PROPOSAL_REJECTED = {
  id: "app-proposal-4",
  title: "Proposal Application",
  createdBy: { userId: "u1", fullName: "john.doe" },
  type: APPLICATION_TYPE.proposal,
  status: APPLICATION_STATUS.pending,
  canUserApprove: false,
  createdAt: "2026-04-10",
  approvals: [
    {
      stepNo: 1,
      comment: "<p>Mẫu đạt yêu cầu.</p>",
      approvedAt: "2026-04-11T09:30:00Z",
      approvalStatus: APPROVAL_STATUS.approved,
      approvedBy: { userId: "manager-1", fullName: "anna.nguyen" },
    },
    {
      stepNo: 2,
      comment: "<p>Thiếu thông tin kỹ thuật, cần bổ sung.</p>",
      approvedAt: "2026-04-12T11:00:00Z",
      approvalStatus: APPROVAL_STATUS.rejected,
      approvedBy: { userId: "director-1", fullName: "minh.tran" },
    },
  ],
};

// Default alias used by existing table/export mocks
const MOCK_APPLICATION_PROPOSAL = MOCK_APPLICATION_PROPOSAL_STEP2_PENDING;

export const mockProposalTable: ProposalTableDomain[] = [
  {
    id: "2",
    title: "Don de xuat - buoc 1 cho duyet",
    creator: "ACSC",
    createdAt: "2025-02-02",
    type: PROPOSAL_TYPE.draft,
    description: "",
    application: MOCK_APPLICATION_PROPOSAL_STEP1_PENDING,
  },
  {
    id: "3",
    title: "Don de xuat - buoc 2 cho duyet",
    creator: "ACSC",
    createdAt: "2025-02-03",
    type: PROPOSAL_TYPE.draft,
    description: "",
    application: MOCK_APPLICATION_PROPOSAL_STEP2_PENDING,
  },
  {
    id: "4",
    title: "Don de xuat - da duyet",
    creator: "ACSC",
    createdAt: "2025-02-04",
    type: PROPOSAL_TYPE.draft,
    description: "",
    application: MOCK_APPLICATION_PROPOSAL_ALL_APPROVED,
  },
  {
    id: "5",
    title: "Don de xuat - bi tu choi",
    creator: "ACSC",
    createdAt: "2025-02-05",
    type: PROPOSAL_TYPE.draft,
    description: "",
    application: MOCK_APPLICATION_PROPOSAL_REJECTED,
  },
];

export const mockProposalDetail: ProposalDetailDomain = {
  id: "1",
  title: "Don de xuat 1",
  creator: "ACSC",
  createdAt: "2025-02-02",
  type: PROPOSAL_TYPE.draft,
  draftId: "ITEM-001",
  technicalSketchId: undefined,
  description: "",
  application: MOCK_APPLICATION_PROPOSAL,
};

/** Step 1 pending — no completed approvals → only review section shown */
export const mockProposalDetailStep1Pending: ProposalDetailDomain = {
  id: "2",
  title: "Don de xuat - buoc 1 cho duyet",
  creator: "ACSC",
  createdAt: "2025-02-02",
  type: PROPOSAL_TYPE.draft,
  draftId: "ITEM-002",
  technicalSketchId: undefined,
  description: "",
  application: MOCK_APPLICATION_PROPOSAL_STEP1_PENDING,
};

/** Step 1 approved, step 2 pending — both sections shown */
export const mockProposalDetailStep2Pending: ProposalDetailDomain = {
  id: "3",
  title: "Don de xuat - buoc 2 cho duyet",
  creator: "ACSC",
  createdAt: "2025-02-02",
  type: PROPOSAL_TYPE.draft,
  draftId: "ITEM-003",
  technicalSketchId: undefined,
  description: "",
  application: MOCK_APPLICATION_PROPOSAL_STEP2_PENDING,
};

/** Both steps approved — only approval section shown */
export const mockProposalDetailAllApproved: ProposalDetailDomain = {
  id: "4",
  title: "Don de xuat - da duyet",
  creator: "ACSC",
  createdAt: "2025-02-02",
  type: PROPOSAL_TYPE.draft,
  draftId: "ITEM-004",
  technicalSketchId: undefined,
  description: "",
  application: MOCK_APPLICATION_PROPOSAL_ALL_APPROVED,
};

/** Step 1 approved, step 2 rejected — only approval section shown */
export const mockProposalDetailRejected: ProposalDetailDomain = {
  id: "5",
  title: "Don de xuat - bi tu choi",
  creator: "ACSC",
  createdAt: "2025-02-02",
  type: PROPOSAL_TYPE.draft,
  draftId: "ITEM-005",
  technicalSketchId: undefined,
  description: "",
  application: MOCK_APPLICATION_PROPOSAL_REJECTED,
};

export const mockProposalTableResponse: ProposalTableResponseDomain = {
  proposalList: mockProposalTable,
  perms: {
    canViewDetail: true,
    enableCanUserApproveFilterAtStart: false,
    enableCreateByFilterAtStart: false,
  },
};

export const mockProposalDetailResponse: ProposalDetailResponseDomain = {
  proposal: mockProposalDetail,
  currentStep: 2,
  needReview: mockProposalDetail.application.canUserApprove,
  draft: MOCK_DRAFT_DETAIL_RESPONSE,
  sketch: MOCK_SKETCH_DETAIL_RESPONSE,
  perms: {
    canReview: mockProposalDetail.application.canUserApprove,
  },
};

export const mockProposalDetailStep1PendingResponse: ProposalDetailResponseDomain =
  {
    proposal: mockProposalDetailStep1Pending,
    currentStep: 1,
    needReview: mockProposalDetailStep1Pending.application.canUserApprove,
    draft: MOCK_DRAFT_DETAIL_RESPONSE,
    sketch: MOCK_SKETCH_DETAIL_RESPONSE,
    perms: {
      canReview: mockProposalDetailStep1Pending.application.canUserApprove,
    },
  };

export const mockProposalDetailStep2PendingResponse: ProposalDetailResponseDomain =
  {
    proposal: mockProposalDetailStep2Pending,
    currentStep: 2,
    needReview: mockProposalDetailStep2Pending.application.canUserApprove,
    draft: MOCK_DRAFT_DETAIL_RESPONSE,
    sketch: MOCK_SKETCH_DETAIL_RESPONSE,
    perms: {
      canReview: mockProposalDetailStep2Pending.application.canUserApprove,
    },
  };

export const mockProposalDetailAllApprovedResponse: ProposalDetailResponseDomain =
  {
    proposal: mockProposalDetailAllApproved,
    currentStep: 0,
    needReview: false,
    draft: MOCK_DRAFT_DETAIL_RESPONSE,
    sketch: MOCK_SKETCH_DETAIL_RESPONSE,
    perms: {
      canReview: mockProposalDetailAllApproved.application.canUserApprove,
    },
  };

export const mockProposalDetailRejectedResponse: ProposalDetailResponseDomain =
  {
    proposal: mockProposalDetailRejected,
    currentStep: 0,
    needReview: false,
    draft: MOCK_DRAFT_DETAIL_RESPONSE,
    sketch: MOCK_SKETCH_DETAIL_RESPONSE,
    perms: {
      canReview: mockProposalDetailRejected.application.canUserApprove,
    },
  };

export const mockProposalExport: ProposalExportDomain[] = [
  {
    id: "1",
    title: "Don de xuat 1",
    creator: "ACSC",
    createdAt: "2025-02-02",
  },
  {
    id: "2",
    title: "Don de xuat 2",
    creator: "ACSC",
    createdAt: "2004-01-12",
  },
  {
    id: "3",
    title: "Don de xuat 3",
    creator: "ACSC",
    createdAt: "2004-01-12",
  },
];
