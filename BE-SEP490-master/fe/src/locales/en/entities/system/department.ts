export const department = {
  pages: {
    list: "Department management",
    detail: "Department detail",
    create: "Create department",
    update: "Update department",
  },
  sections: {
    users: "Department users",
  },
  labels: {
    name: "Department name",
    code: "Department code",
    description: "Description",
    status: "Status",
  },
  errors: {
    invalidId: "Invalid department ID",
    notFound: "Department not found",
    emptyList: "No departments found",
    invalidName: "Department name is invalid.",
    invalidStatus: "Department status is invalid.",
    invalidData: "Department data is invalid.",
    notFoundDetail: "The requested department could not be found.",
    modifiedByOther: "The department was modified by someone else.",
    statusUpdatePermissionDenied:
      "Status update was skipped because you do not have permission.",
    statusUpdateNonEmptyForbidden:
      "Status update was skipped because this department still has working users.",
    statusUpdateMissingTarget:
      "Status update was skipped because the target department status data is unavailable.",
    statusUpdateFailed:
      "Department updated successfully, but status update could not be applied.",
    statusUpdateLocked: "Status is locked and cannot be changed.",
    updateFailed: "Failed to update the department.",
    createFailed: "Failed to create the department.",
    loadListFailed: "Failed to load the department list.",
    loadDetailFailed: "Failed to load department details.",
    exportLimitExceeded: "The export exceeds the allowed data limit.",
    exportFailed: "Failed to export department data.",
    codeDuplicate: "Department code already exists.",
    notActive: "Department is not active.",
  },
} as const;
