export type ProductivityTaskType = "EFFORT" | "QUANTITY";

export type ProductivityDto = {
  id: string;
  productivity: number;
  unit: string;
  workingHoursPerDay: number;
};

export type ProductivityCreateDto = {
  productivity: number;
  unit: string;
  workingHoursPerDay: number;
};

export type ProductivityUpdateDto = {
  productivity: number;
  unit: string;
  workingHoursPerDay: number;
};
