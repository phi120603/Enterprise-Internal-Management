import { type SelectOption } from "@/components/composite/select-field";
import { DRAFT_UI_STATUS, type DraftUiStatus } from "@/entities/draft";
import { TEXT_TONES, type TextTone } from "@/components/typography/text";
import { type DraftTableDomain } from "@/entities/draft";

export type DraftSelectOption = SelectOption<string>;

function mapDraftToOption(draft: DraftTableDomain): DraftSelectOption {
  return {
    value: draft.id,
    label: draft.name,
  };
}

export function buildDraftSelectOptions(
  drafts: DraftTableDomain[],
): DraftSelectOption[] {
  return drafts.map(mapDraftToOption);
}

export function getDraftStatusTone(
  status: DraftUiStatus,
): TextTone | undefined {
  switch (status) {
    case DRAFT_UI_STATUS.approved:
      return TEXT_TONES.success;
    case DRAFT_UI_STATUS.rejected:
    case DRAFT_UI_STATUS.rejectedByHod:
      return TEXT_TONES.danger;
    default:
      return undefined;
  }
}
