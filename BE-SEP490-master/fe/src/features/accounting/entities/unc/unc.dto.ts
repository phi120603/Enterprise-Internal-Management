type UncBaseDto = {
  id: string;
  uncCode: string; // Mã UNC
  createdAt: string; // ISO string
  amount: number; // raw number
  processedDate: string; // ISO string
};

export type UncTableDto = UncBaseDto;

export type UncDetailDto = UncBaseDto;

export type UncCreateDto = {
  uncCode: string;
  amount: number;
  processedDate: string;
};

export type UncUpdateDto = {
  uncCode: string;
  amount: number;
  processedDate: string;
};

export type UncBulkCreateDto = {
  uncCode: string;
  amount: number;
  processedDate: string;
};

export type UncExportDto = UncBaseDto;
