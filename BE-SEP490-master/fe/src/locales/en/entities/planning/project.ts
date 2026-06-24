export const project = {
  pages: {
    list: "Project management",
    detail: "Project detail",
    create: "Create new project",
    update: "Update project",
  },
  labels: {
    name: "Project name",
    description: "Description",
    createdTime: "Created date",
    planCount: "Plan count",
    cardTitle: "Project",
  },
  actions: {
    viewDetail: "View project detail",
  },
  errors: {
    invalidId: "Invalid project ID",
    notFound: "Project not found",
    emptyList: "No projects found",
    invalidName: "Project name is invalid.",
    duplicateName: "Project name already exists.",
    invalidData: "Project data is invalid.",
    notFoundDetail: "The requested project could not be found.",
    modifiedByOther: "The project was modified by someone else.",
    createFailed: "Failed to create the project.",
    updateFailed: "Failed to update the project.",
    loadListFailed: "Failed to load the project list.",
    loadDetailFailed: "Failed to load project details.",
    exportFailed: "Failed to export the project list.",
  },
} as const;
