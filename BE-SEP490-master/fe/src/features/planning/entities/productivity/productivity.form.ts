export type ProductivityFormData = {
  productivity: string;
  unit: string;
  workingHoursPerDay: string;
};

export const PRODUCTIVITY_FORM_DEFAULTS: ProductivityFormData = {
  productivity: "",
  unit: "",
  workingHoursPerDay: "",
};

export const PRODUCTIVITY_MAX_LENGTH = {
  unit: 50,
} as const;
