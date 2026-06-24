export const notification = {
  errors: {
    notFound: "Notification not found.",
    recipientRequired: "Recipient list cannot be empty.",
    userNotFound: "Target user not found.",
    userInactive: "Cannot send notification to a deactivated account.",
    notLoggedIn: "User is not logged in.",
    createFailed: "Failed to send notification.",
    markReadFailed: "Failed to mark notification as read.",
    loadListFailed: "Failed to load notifications.",
  },
} as const;
