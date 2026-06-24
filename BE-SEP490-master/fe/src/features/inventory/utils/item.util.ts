import { ITEM_STATUS_UI, type ItemStatusUi } from "@/entities/item";
import { TEXT_TONES, type TextTone } from "@/components/typography/text";

export function getItemStatusTone(status: ItemStatusUi): TextTone | undefined {
  switch (status) {
    case ITEM_STATUS_UI.active:
      return TEXT_TONES.success;
    case ITEM_STATUS_UI.inactive:
      return TEXT_TONES.danger;
    case ITEM_STATUS_UI.discontinued:
      return TEXT_TONES.danger;
    default:
      return undefined;
  }
}
