import { type ApprovalDto } from "./approval.dto";
import { type Approval } from "./approval.model";
import { type ApprovalUi } from "./approval.ui";
import { assertMapped } from "@/utils";
import {
  APPROVAL_STATUS_DTO_TO_DOMAIN,
  APPROVAL_STATUS_DOMAIN_TO_UI,
} from "./approval.status.map";

/* DTO -> Domain */
export function mapApprovalDtoToDomain(dto: ApprovalDto): Approval {
  const approvalStatus = assertMapped(
    APPROVAL_STATUS_DTO_TO_DOMAIN[dto.approvalStatus],
    `Unknown approval status from DTO: ${dto.approvalStatus}`,
  );

  return {
    stepNo: dto.stepNo,
    comment: dto.comment,
    approvedAt: dto.approvedAt,
    approvalStatus,
    approvedBy: dto.approvedBy
      ? { userId: dto.approvedBy.userID, fullName: dto.approvedBy.fullName }
      : undefined,
  };
}

/* Domain -> UI */
export function mapApprovalDomainToUi(domain: Approval): ApprovalUi {
  const approvalStatus = assertMapped(
    APPROVAL_STATUS_DOMAIN_TO_UI[domain.approvalStatus],
    `Unknown approval status from domain: ${domain.approvalStatus}`,
  );

  return {
    stepNo: domain.stepNo,
    comment: domain.comment,
    approvedAt: domain.approvedAt,
    approvalStatus,
    approvedBy: domain.approvedBy
      ? {
          userId: domain.approvedBy.userId,
          fullName: domain.approvedBy.fullName,
        }
      : undefined,
  };
}
