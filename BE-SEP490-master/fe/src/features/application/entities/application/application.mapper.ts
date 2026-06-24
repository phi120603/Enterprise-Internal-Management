import {
  type ApplicationDto,
  type ApplicationDtoResponse,
  type ApplicationCreateDto,
  type ApplicationBulkCreateDto,
  type ApplicationExportDto,
} from "./application.dto";
import {
  type ApplicationDomain,
  type ApplicationResponseDomain,
} from "./application.model";
import {
  type ApplicationUi,
  type ApplicationUiType,
  type ApplicationUiStatus,
} from "./application.ui";
import { type ApplicationFormData } from "./application.form";
import { formatDateISOToVN, assertMapped } from "@/utils";
import {
  APPLICATION_STATUS_DOMAIN_TO_DTO,
  APPLICATION_STATUS_DOMAIN_TO_UI,
  APPLICATION_STATUS_DTO_TO_DOMAIN,
  APPLICATION_STATUS_UI_TO_DOMAIN,
  APPLICATION_TYPE_DOMAIN_TO_DTO,
  APPLICATION_TYPE_DOMAIN_TO_UI,
  APPLICATION_TYPE_DTO_TO_DOMAIN,
  APPLICATION_TYPE_UI_TO_DOMAIN,
} from "./application.status.map";
import { type ApplicationExportDomain } from "./application.export";
import { type ApplicationImportFileRow } from "./application.import";
import { type ApplicationRow } from "./application.row";
import {
  mapApprovalDtoToDomain,
  mapApprovalDomainToUi,
  type Approval,
} from "@/entities/approval";
import { getDisplayApprovalStepNo } from "@/features/application/utils";

function normalizeApprovalSteps(approvals: Approval[]): Approval[] {
  const usesZeroBasedSteps = approvals.some(
    (approval) => approval.stepNo === 0,
  );

  if (!usesZeroBasedSteps) {
    return approvals;
  }

  return approvals.map((approval) => ({
    ...approval,
    stepNo: approval.stepNo + 1,
  }));
}

export function mapApplicationDtoToDomain(
  dto: ApplicationDto,
): ApplicationDomain {
  const type = assertMapped(
    APPLICATION_TYPE_DTO_TO_DOMAIN[dto.applicationType],
    `Unknown application type from DTO: ${dto.applicationType}`,
  );
  const status = assertMapped(
    APPLICATION_STATUS_DTO_TO_DOMAIN[dto.applicationStatus],
    `Unknown application status from DTO: ${dto.applicationStatus}`,
  );

  return {
    id: dto.id,
    title: dto.title,
    createdBy: {
      userId: dto.createBy.userID,
      fullName: dto.createBy.fullName,
    },
    type,
    status,
    canUserApprove: dto.canUserApprove,
    createdAt: dto.createAt,
    approvals: normalizeApprovalSteps(dto.approval.map(mapApprovalDtoToDomain)),
  };
}

export function mapApplicationResponseDtoToDomain(
  dto: ApplicationDtoResponse,
): ApplicationResponseDomain {
  return {
    applicationList: dto.applicationList.map(mapApplicationDtoToDomain),
    perms: dto.perms,
  };
}

/* Domain → UI */
export function mapApplicationDomainToUi(
  application: ApplicationDomain,
): ApplicationUi {
  const type = assertMapped(
    APPLICATION_TYPE_DOMAIN_TO_UI[application.type],
    `Unknown application domain type: ${application.type}`,
  );
  const status = assertMapped(
    APPLICATION_STATUS_DOMAIN_TO_UI[application.status],
    `Unknown application domain status: ${application.status}`,
  );

  return {
    id: application.id,
    title: application.title,
    createdAt: formatDateISOToVN(application.createdAt),
    type,
    typeKey: application.type,
    status,
    canUserApprove: application.canUserApprove,
    createdBy: {
      userId: application.createdBy.userId,
      fullName: application.createdBy.fullName,
    },
    approvals: application.approvals.map(mapApprovalDomainToUi),
    approvalStep: getDisplayApprovalStepNo(application.approvals),
  };
}

/* Domain → FormData */
export function mapApplicationDomainToForm(
  application: ApplicationDomain,
): ApplicationFormData {
  return {
    title: application.title,
    creator: application.createdBy.fullName,
    type: application.type,
    status: application.status,
    createdAt: application.createdAt,
  };
}

/* FormData → DTO */
export function mapApplicationFormToCreateDto(
  data: ApplicationFormData,
): ApplicationCreateDto {
  const type = assertMapped(
    APPLICATION_TYPE_DOMAIN_TO_DTO[data.type],
    `Unknown application domain type: ${data.type}`,
  );
  const status = assertMapped(
    APPLICATION_STATUS_DOMAIN_TO_DTO[data.status],
    `Unknown application domain status: ${data.status}`,
  );

  return {
    title: data.title,
    createAt: data.createdAt,
    applicationType: type,
    applicationStatus: status,
  };
}

/* DTO → Domain (Export) */
export function mapApplicationExportDtoToDomain(
  dto: ApplicationExportDto,
): ApplicationExportDomain {
  const domainType = assertMapped(
    APPLICATION_TYPE_DTO_TO_DOMAIN[dto.applicationType],
    `Unknown application type from export DTO: ${dto.applicationType}`,
  );
  const domainStatus = assertMapped(
    APPLICATION_STATUS_DTO_TO_DOMAIN[dto.applicationStatus],
    `Unknown application status from export DTO: ${dto.applicationStatus}`,
  );

  const uiType: ApplicationUiType = assertMapped(
    APPLICATION_TYPE_DOMAIN_TO_UI[domainType],
    `Missing UI mapping for type: ${domainType}`,
  );
  const uiStatus: ApplicationUiStatus = assertMapped(
    APPLICATION_STATUS_DOMAIN_TO_UI[domainStatus],
    `Missing UI mapping for status: ${domainStatus}`,
  );

  return {
    id: dto.id,
    title: dto.title,
    creator: dto.createBy.fullName,
    type: uiType,
    status: uiStatus,
    createdAt: dto.createAt,
  };
}

export function mapApplicationRowToBulkCreateDto(
  application: ApplicationRow,
): ApplicationBulkCreateDto {
  const domainType = assertMapped(
    APPLICATION_TYPE_UI_TO_DOMAIN[application.type],
    `Unknown application UI type: ${application.type}`,
  );
  const domainStatus = assertMapped(
    APPLICATION_STATUS_UI_TO_DOMAIN[application.status],
    `Unknown application UI status: ${application.status}`,
  );

  const dtoType = assertMapped(
    APPLICATION_TYPE_DOMAIN_TO_DTO[domainType],
    `Unknown application domain type: ${domainType}`,
  );
  const dtoStatus = assertMapped(
    APPLICATION_STATUS_DOMAIN_TO_DTO[domainStatus],
    `Unknown application domain status: ${domainStatus}`,
  );

  return {
    title: application.title,
    createAt: application.createdAt,
    applicationType: dtoType,
    applicationStatus: dtoStatus,
  };
}

export function mapApplicationImportFileRowToRow(
  row: ApplicationImportFileRow,
): ApplicationRow {
  return {
    ...row,
  };
}
