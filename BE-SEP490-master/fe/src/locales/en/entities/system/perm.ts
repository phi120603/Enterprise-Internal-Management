export const perm = {
  pages: {
    list: "Permission management",
  },
  labels: {
    name: "Permission name",
    description: "Description",
    permissionType: "Permission type",
    department: "Department",
    role: "Role",
    permit: "Permitted",
  },
  actions: {
    viewDetail: "View role matrix",
    update: "Update permission",
  },
  errors: {
    emptyList: "No permissions found",
    notFound: "Permission not found",
    loadListFailed: "Failed to load permission list",
    loadDetailFailed: "Failed to load permission details",
    updateFailed: "Failed to update permission",
  },
} as const;
