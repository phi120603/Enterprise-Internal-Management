export const setting = {
  title: "Settings",
  description: "Manage your account and application preferences.",
  appSectionTitle: "App Settings",
  accountSectionTitle: "Account Settings",
  passwordSectionTitle: "Change Password",
  language: "Language",
  languageSubText:
    "Select your language. This setting is saved to this browser.",
  productivitySectionTitle: "Task Productivity",
  productivityEffortTitle: "Effort Task Productivity",
  productivityQuantityTitle: "Quantity Task Productivity",
  productivityName: "Name",
  productivityValue: "Productivity",
  productivityUnit: "Unit",
  productivityWorkingHoursPerDay: "Working Hours / Day",
  productivityUpdateSuccess: "Productivity updated successfully.",
  productivityUpdateFailed: "Failed to update productivity. Please try again.",
  productivityNotFound: "Productivity not found.",
  productivityMustBePositive: "Productivity value must be positive.",
  productivityWorkingHoursZero: "Working hours per day cannot be zero.",
  productivityWorkingHoursExceeds24H:
    "Working hours per day cannot exceed 24 hours.",
} as const;
