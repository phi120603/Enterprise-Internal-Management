import { type PermUpdateDto } from "./perm.dto";
import { type PermDetailDomain } from "./perm.model";

export type PermFormItemData = {
  id: string;
  permit: boolean;
};

export type PermFormData = {
  description: string;
  permItems: PermFormItemData[];
};

export const PERM_FORM_DEFAULTS: PermFormData = {
  description: "",
  permItems: [],
};

export const PERM_MAX_LENGTH = {
  description: 2000,
} as const;

export function mapPermDetailToForm(
  detail: PermDetailDomain,
  description: string,
): PermFormData {
  return {
    description,
    permItems: detail.permItems.map((item) => ({
      id: item.id,
      permit: item.permit,
    })),
  };
}

export function mapPermFormToUpdateDto(data: PermFormData): PermUpdateDto {
  return {
    description: data.description,
    permList: data.permItems.map((item) => ({
      id: item.id,
      permit: item.permit,
    })),
  };
}
