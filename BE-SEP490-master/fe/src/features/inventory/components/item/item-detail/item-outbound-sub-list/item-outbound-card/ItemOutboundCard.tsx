import { TableItemCard } from "@/components/composite/table-card-list";
import { Button } from "@/components/composite/button";
import { Text } from "@/components/typography/text";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { type ItemOutboundDomain } from "@/entities/item";
import { formatDateISOToVN } from "@/utils";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const INV = LOCALE_KEYS.inventory;
const CK = LOCALE_KEYS.common;

type ItemOutboundCardProps = {
  outbound: ItemOutboundDomain;
  onViewDetail?: (outboundNoteId: string) => void;
  disableViewDetail?: boolean;
};

export function ItemOutboundCard({
  outbound,
  onViewDetail,
  disableViewDetail = false,
}: ItemOutboundCardProps) {
  return (
    <TableItemCard
      title={outbound.outboundNote.outboundNoteTitle}
      fields={[
        {
          label: translateKey(INV.item.labels.exportQuantity),
          value: (
            <Text
              textSize={TABLE_TYPOGRAPHY.cell.size}
              weight={TABLE_TYPOGRAPHY.cell.weight}
            >
              {outbound.exportQuantity}
            </Text>
          ),
        },
        {
          label: translateKey(INV.item.labels.outboundCreatedAt),
          value: (
            <Text
              textSize={TABLE_TYPOGRAPHY.cell.size}
              weight={TABLE_TYPOGRAPHY.cell.weight}
            >
              {formatDateISOToVN(outbound.createdAt)}
            </Text>
          ),
        },
      ]}
      action={
        <Button
          onClick={() => onViewDetail?.(outbound.outboundNote.outboundNoteId)}
          disabled={disableViewDetail}
        >
          {translateKey(CK.viewDetails)}
        </Button>
      }
    />
  );
}
