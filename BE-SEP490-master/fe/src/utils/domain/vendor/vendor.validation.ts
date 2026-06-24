import { type FieldValidator } from "@/types";
import { validationMessage } from "../../form.util";

/**
 * Creates a FieldValidator for an inline vendor reference object { name: string }.
 * Accepts a locale label key and max length so it can be reused in any feature
 * that embeds a vendor reference (e.g. the record form).
 */
export function makeVendorRefValidator(
  labelKey: string,
  maxLength: number,
): FieldValidator<{ name: string }> {
  return (vendor) => {
    if (!vendor.name.trim()) {
      return validationMessage.required(labelKey);
    }

    if (vendor.name.length > maxLength) {
      return validationMessage.maxLength(labelKey, maxLength);
    }

    return undefined;
  };
}
