type UncBase = {
  id: string;
  code: string;
  createdDate: string; // formatted vi-VN date
  amount: number; // formatted currency
  processedDate: string; // formatted vi-VN date
};

export type UncTableDomain = UncBase;

export type UncDetailDomain = UncBase;
