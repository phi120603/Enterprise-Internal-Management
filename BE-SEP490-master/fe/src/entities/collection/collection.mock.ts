import { DRAFT_STATUS } from "@/entities/draft";
import { type CollectionExportDomain } from "./collection.export";
import {
  type CollectionDetailDomain,
  type CollectionPlan,
  type CollectionTableDomain,
} from "./collection.model";

const mockPlan: CollectionPlan = {
  planId: "p1",
  planName: "Kế hoạch Q1 2026",
};

export const mockCollectionTable: CollectionTableDomain[] = [
  {
    id: "1",
    name: "Bộ sưu tập Xuân 2026",
    code: "BST-001",
    createAt: "2026-03-01T00:00:00Z",
    updateAt: "2026-03-15T00:00:00Z",
    createBy: { userId: "u1", fullName: "admin" },
    plan: mockPlan,
    drafts: [
      {
        id: "1",
        name: "Spring Jacket V1",
        collectionId: "1",
        collection: "Bộ sưu tập Xuân 2026",
        proposalId: "proposal-1",
        status: DRAFT_STATUS.editing,
        version: 1,
        createAt: "2026-03-01T00:00:00Z",
        updateAt: "2026-03-01T00:00:00Z",
        createBy: { userId: "u1", fullName: "admin" },
        sketches: [],
        approvals: [],
        redirectToProposalReview: true,
      },
    ],
  },
  {
    id: "2",
    name: "Bộ sưu tập Hè 2026",
    code: "BST-002",
    createAt: "2026-03-10T00:00:00Z",
    updateAt: "2026-03-20T00:00:00Z",
    createBy: { userId: "u1", fullName: "admin" },
    plan: mockPlan,
    drafts: [],
  },
];

export const mockCollectionDetail: CollectionDetailDomain = {
  id: "1",
  name: "Bộ sưu tập Xuân 2026",
  code: "BST-XUAN-2026",
  createAt: "2026-03-01T00:00:00Z",
  updateAt: "2026-03-15T00:00:00Z",
  createBy: { userId: "u1", fullName: "admin" },
  plan: mockPlan,
  drafts: [
    {
      id: "1",
      name: "Spring Jacket V1",
      collectionId: "1",
      collection: "Bộ sưu tập Xuân 2026",
      proposalId: "proposal-1",
      status: DRAFT_STATUS.editing,
      version: 1,
      createAt: "2026-03-01T00:00:00Z",
      updateAt: "2026-03-01T00:00:00Z",
      createBy: { userId: "u1", fullName: "admin" },
      sketches: [],
      approvals: [],
      redirectToProposalReview: true,
    },
    {
      id: "2",
      name: "Floral Dress V2",
      collectionId: "1",
      collection: "Bộ sưu tập Xuân 2026",
      proposalId: "proposal-2",
      status: DRAFT_STATUS.submitted,
      version: 2,
      createAt: "2026-03-01T00:00:00Z",
      updateAt: "2026-03-01T00:00:00Z",
      createBy: { userId: "u1", fullName: "admin" },
      sketches: [],
      approvals: [],
      redirectToProposalReview: true,
    },
  ],
};

export const mockCollectionExport: CollectionExportDomain[] = [
  {
    id: "1",
    name: "Bộ sưu tập Xuân 2026",
  },
  {
    id: "2",
    name: "Bộ sưu tập Hè 2026",
  },
];
