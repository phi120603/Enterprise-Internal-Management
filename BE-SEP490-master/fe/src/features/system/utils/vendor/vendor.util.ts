import { VENDOR_STATUS_UI, type VendorStatusUi } from "@/entities/vendor";
import { TEXT_TONES, type TextTone } from "@/components/typography/text";

export function getVendorStatusTone(
  status: VendorStatusUi,
): TextTone | undefined {
  switch (status) {
    case VENDOR_STATUS_UI.active:
      return TEXT_TONES.success;
    case VENDOR_STATUS_UI.inactive:
      return TEXT_TONES.danger;
    default:
      return undefined;
  }
}
