import {
  APPLICATION_UI_STATUS,
  type ApplicationUiStatus,
  APPLICATION_TYPE,
  type ApplicationType,
  type ApplicationPermsDomain,
} from "../entities/application";
import { type Approval } from "@/entities/approval";
import { getActiveApproval } from "./approval.util";
import { ROUTES } from "@/data/config/routing/routes";
import { TEXT_TONES, type TextTone } from "@/components/typography/text";

function buildProposalDetailPath(
  id: string,
  lookupBy: "applicationId" | "proposalId",
): string {
  return `${ROUTES.application.proposalDetail.to(id)}?lookupBy=${lookupBy}`;
}

function buildApplicationLookupDetailPath(path: string): string {
  return `${path}?lookupBy=applicationId`;
}

export function getApplicationStatusTone(
  status: ApplicationUiStatus,
): TextTone | undefined {
  switch (status) {
    case APPLICATION_UI_STATUS.approved:
      return TEXT_TONES.success;
    case APPLICATION_UI_STATUS.rejected:
      return TEXT_TONES.danger;
    case APPLICATION_UI_STATUS.completed:
      return TEXT_TONES.success;
    case APPLICATION_UI_STATUS.cancelled:
      return TEXT_TONES.danger;
    case APPLICATION_UI_STATUS.pending:
      return undefined;
    case APPLICATION_UI_STATUS.inProgress:
      return undefined;
    case APPLICATION_UI_STATUS.submitted:
      return undefined;
    default:
      return undefined;
  }
}

/**
 * Returns the current actionable approval step — the latest step whose status
 * is NOT terminal (approved / rejected / skipped). Returns undefined if there
 * is no such step.
 */
export function getPendingApproval(
  approvals: Approval[],
): Approval | undefined {
  return getActiveApproval(approvals);
}

export function getApplicationDetailPath(
  type: ApplicationType,
  id: string,
): string {
  switch (type) {
    case APPLICATION_TYPE.proposal:
      return buildProposalDetailPath(id, "applicationId");
    case APPLICATION_TYPE.record:
      return buildApplicationLookupDetailPath(
        ROUTES.application.recordDetail.to(id),
      );
    case APPLICATION_TYPE.softGrn:
      return buildApplicationLookupDetailPath(
        ROUTES.application.softGrnDetail.to(id),
      );
    case APPLICATION_TYPE.qc:
      return buildApplicationLookupDetailPath(
        ROUTES.application.qcDetail.to(id),
      );
    case APPLICATION_TYPE.replacementOrder:
      return buildApplicationLookupDetailPath(
        ROUTES.application.replacementOrderDetail.to(id),
      );
    case APPLICATION_TYPE.hardGrn:
      return buildApplicationLookupDetailPath(
        ROUTES.application.hardGrnDetail.to(id),
      );
    case APPLICATION_TYPE.outboundNote:
      return buildApplicationLookupDetailPath(
        ROUTES.application.outboundNoteDetail.to(id),
      );
    default:
      return ROUTES.application.applicationDetail.to(id);
  }
}

const DETAIL_PERMISSION_BY_TYPE = {
  [APPLICATION_TYPE.proposal]: "viewProposalDetail",
  [APPLICATION_TYPE.record]: "viewRecordDetail",
  [APPLICATION_TYPE.softGrn]: "viewSoftGrnDetail",
  [APPLICATION_TYPE.qc]: "viewQcDetail",
  [APPLICATION_TYPE.replacementOrder]: "viewReplacementOrderDetail",
  [APPLICATION_TYPE.hardGrn]: "viewHardGrnDetail",
  [APPLICATION_TYPE.outboundNote]: "viewOutboundNoteDetail",
  [APPLICATION_TYPE.gifting]: true,
  [APPLICATION_TYPE.payment]: true,
  [APPLICATION_TYPE.report]: true,
} as const satisfies Record<
  ApplicationType,
  keyof ApplicationPermsDomain | true
>;

export function canViewApplicationDetail(
  type: ApplicationType,
  perms?: ApplicationPermsDomain,
): boolean {
  const permission = DETAIL_PERMISSION_BY_TYPE[type];

  if (permission === true) {
    return true;
  }

  return perms?.[permission] ?? false;
}
