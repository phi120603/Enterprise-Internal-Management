import { Text, TEXT_SIZES, TEXT_TONES } from "../../typography/text";
import { getPaginationRange } from "@/utils";
import { LOCALE_KEYS } from "@/locales";
import { translateKey, translateKeyWithParams } from "@/lib";

type PaginationInfoProps = {
  page: number;
  pageSize: number;
  totalItems: number;
};

const CK = LOCALE_KEYS.common;

export function PaginationInfo({
  page,
  pageSize,
  totalItems,
}: PaginationInfoProps) {
  if (totalItems === 0) {
    return (
      <Text textSize={TEXT_SIZES.sm} tone={TEXT_TONES.muted}>
        {translateKey(CK.noResults)}
      </Text>
    );
  }

  const { start, end } = getPaginationRange(page, pageSize, totalItems);

  return (
    <Text textSize={TEXT_SIZES.base} tone={TEXT_TONES.secondary}>
      {translateKeyWithParams(CK.paginationSummary, {
        start,
        end,
        total: totalItems,
      })}
    </Text>
  );
}
