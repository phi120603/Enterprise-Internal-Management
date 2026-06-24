type UncBaseUi = {
  id: string;
  uncCode: string; // UNC code
  createdAt: string; // ISO string
  amount: string; // formatted string with currency, e.g. "1.000.000 VND"
  processedDate: string; // ISO string
};

export type UncTableUi = UncBaseUi;

export type UncDetailUi = UncBaseUi;
