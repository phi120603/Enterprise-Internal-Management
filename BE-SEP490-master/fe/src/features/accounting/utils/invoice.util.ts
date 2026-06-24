import { INVOICE_UI_STATUS, type InvoiceUiStatus } from "../entities/invoice";
import { TEXT_TONES, type TextTone } from "@/components/typography/text";

export function getInvoiceStatusTone(
  status: InvoiceUiStatus,
): TextTone | undefined {
  switch (status) {
    case INVOICE_UI_STATUS.paid:
      return TEXT_TONES.success;
    case INVOICE_UI_STATUS.unpaid:
      return TEXT_TONES.danger;
    default:
      return undefined;
  }
}
