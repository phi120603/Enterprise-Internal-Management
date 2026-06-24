export const messages = {
  auth: {
    noPermission: "You do not have permission to access this page.",
    loginRequiredTitle: "Login Required",
    loginRequired: "Please log in to continue.",
    sessionExpired: "Your session has expired. Please log in again.",
    logoutConfirmTitle: "Confirm Logout",
    logoutConfirmMessage: "Are you sure you want to log out?",
    logoutAction: "Log out",
  },

  system: {
    backToHome: "Back to home",
    reloadPage: "Reload page",
    dismiss: "Got it",
    cancel: "Cancel",
    confirm: "Confirm",
    deleteAction: "Delete",
    networkError: "Connection error. Please check your network.",
    noActionPermission: "You do not have permission to perform this action.",
    serverTryLater: "Server error. Please try again later.",
    exportFailed: "Export failed. Please try again.",
    exportUnexpected: "An error occurred while exporting the file.",

    unauthorized: {
      heading: "401 - Unauthorized",
      description: "Sorry, you do not have permission to access this page.",
    },

    forbidden: {
      heading: "403 - Forbidden",
      description: "Sorry, you do not have permission to perform this action.",
    },

    notFound: {
      heading: "404 - Page Not Found",
      description: "Sorry, the page you are looking for does not exist.",
    },

    serverError: {
      heading: "500 - Server Error",
      description: "Sorry, something went wrong on the server.",
    },
  },

  navigation: {
    backToOverview: "Back to overview",
    backToLogin: "Back to login",
    leaveWarningTitle: "Unsaved Changes",
    leaveWarningMessage:
      "You have unsaved changes that will be lost if you leave. Do you want to continue?",
    leaveAction: "Leave",

    backToList: {
      sketch: "Back to sketch management",
      draft: "Back to draft management",
      home: "Back to home",
      collection: "Back to collection management",
      fabric: "Back to fabric management",
      record: "Back to record management",
      user: "Back to manager management",
      department: "Back to department management",
      unc: "Back to UNC management",
      invoice: "Back to invoice management",
      plan: "Back to plan management",
      project: "Back to project management",
      application: "Back to application management",
      proposal: "Back to proposal management",
      qc: "Back to QC management",
      hardGrn: "Back to hard GRN management",
      replacementOrder: "Back to replacement order management",
      vendor: "Back to vendor management",
      warehouse: "Back to warehouse management",
      item: "Back to item management",
      softGrn: "Back to soft GRN management",
      outboundNote: "Back to outbound note management",
    },

    backToDetail: {
      proposal: "Back to proposal details",
      sketch: "Back to sketch details",
      draft: "Back to draft details",
      collection: "Back to collection details",
      fabric: "Back to fabric details",
      record: "Back to record details",
      softGrn: "Back to soft GRN details",
      user: "Back to manager details",
      department: "Back to department details",
      unc: "Back to UNC details",
      invoice: "Back to invoice details",
      plan: "Back to plan details",
      project: "Back to project details",
      replacementOrder: "Back to replacement order details",
      vendor: "Back to vendor details",
      warehouse: "Back to warehouse details",
      item: "Back to item details",
      outboundNote: "Back to outbound note details",
    },

    backToCreate: {
      record: "Back to create record",
      softGrn: "Back to create soft GRN",
    },

    backToUpdate: {
      softGrn: "Back to update soft GRN",
    },
  },
} as const;
