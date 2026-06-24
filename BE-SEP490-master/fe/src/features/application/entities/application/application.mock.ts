import {
  APPLICATION_STATUS,
  APPLICATION_TYPE,
  type ApplicationDomain,
  type ApplicationResponseDomain,
} from "./application.model";
import { type ApplicationExportDomain } from "./application.export";
import { APPLICATION_UI_STATUS, APPLICATION_UI_TYPE } from "./application.ui";

export const mockApplications: ApplicationDomain[] = [
  {
    id: "1",
    title: "Đơn đề xuất 1",
    createdBy: { userId: "u1", fullName: "ÁCSC" },
    type: APPLICATION_TYPE.proposal,
    status: APPLICATION_STATUS.pending,
    canUserApprove: false,
    createdAt: "2025-02-02",
    approvals: [],
  },
  {
    id: "2",
    title: "Đơn đề xuất 2",
    createdBy: { userId: "u1", fullName: "ÁCSC" },
    type: APPLICATION_TYPE.proposal,
    status: APPLICATION_STATUS.approved,
    canUserApprove: true,
    createdAt: "2004-01-12",
    approvals: [],
  },
  {
    id: "3",
    title: "Đơn kiểm tra chất lượng 1",
    createdBy: { userId: "u1", fullName: "ÁCSC" },
    type: APPLICATION_TYPE.qc,
    status: APPLICATION_STATUS.pending,
    canUserApprove: false,
    createdAt: "2004-01-12",
    approvals: [],
  },
];

export const mockApplication: ApplicationDomain = {
  id: "1",
  title: "Đơn đề xuất 1",
  createdBy: { userId: "u1", fullName: "ÁCSC" },
  type: APPLICATION_TYPE.proposal,
  status: APPLICATION_STATUS.pending,
  canUserApprove: false,
  createdAt: "2025-02-02",
  approvals: [],
};

export const mockApplicationResponse: ApplicationResponseDomain = {
  applicationList: mockApplications,
  perms: {
    viewProposalDetail: true,
    viewRecordDetail: true,
    viewSoftGrnDetail: true,
    viewQcDetail: true,
    viewReplacementOrderDetail: true,
    viewHardGrnDetail: true,
    viewOutboundNoteDetail: true,
    enableCanUserApproveFilterAtStart: false,
    enableCreateByFilterAtStart: false,
  },
};

export const mockApplicationExport: ApplicationExportDomain[] = [
  {
    id: "1",
    title: "Đơn đề xuất 1",
    creator: "ÁCSC",
    type: APPLICATION_UI_TYPE.proposal,
    status: APPLICATION_UI_STATUS.pending,
    createdAt: "2025-02-02",
  },
  {
    id: "2",
    title: "Đơn đề xuất 2",
    creator: "ÁCSC",
    type: APPLICATION_UI_TYPE.proposal,
    status: APPLICATION_UI_STATUS.approved,
    createdAt: "2004-01-12",
  },
  {
    id: "3",
    title: "Đơn kiểm tra chất lượng 1",
    creator: "ÁCSC",
    type: APPLICATION_UI_TYPE.qc,
    status: APPLICATION_UI_STATUS.pending,
    createdAt: "2004-01-12",
  },
];
