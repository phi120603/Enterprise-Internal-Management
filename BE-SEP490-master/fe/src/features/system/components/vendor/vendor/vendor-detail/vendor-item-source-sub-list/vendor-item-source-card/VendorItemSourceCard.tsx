import { Button } from "@/components/composite/button";
import { TableItemCard } from "@/components/composite/table-card-list";
import { Text } from "@/components/typography/text";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { type VendorItemSourceDomain } from "@/entities/vendor";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { formatDateISOToVN, formatVnd } from "@/utils";

const BOD = LOCALE_KEYS.bod;

type VendorItemSourceCardProps = {
  source: VendorItemSourceDomain;
  onViewDetail?: (id: string) => void;
};

export function VendorItemSourceCard({
  source,
  onViewDetail,
}: VendorItemSourceCardProps) {
  return (
    <TableItemCard
      title={source.itemName}
      fields={[
        {
          label: translateKey(BOD.vendor.labels.itemCode),
          value: (
            <Text
              textSize={TABLE_TYPOGRAPHY.cell.size}
              weight={TABLE_TYPOGRAPHY.cell.weight}
            >
              {source.itemCode}
            </Text>
          ),
        },
        {
          label: translateKey(BOD.vendor.labels.itemSkuCode),
          value: (
            <Text
              textSize={TABLE_TYPOGRAPHY.cell.size}
              weight={TABLE_TYPOGRAPHY.cell.weight}
            >
              {source.itemSkuCode}
            </Text>
          ),
        },
        {
          label: translateKey(BOD.vendor.labels.price),
          value: (
            <Text
              textSize={TABLE_TYPOGRAPHY.cell.size}
              weight={TABLE_TYPOGRAPHY.cell.weight}
            >
              {formatVnd(source.price)}
            </Text>
          ),
        },
        {
          label: translateKey(BOD.vendor.labels.importedQuantity),
          value: (
            <Text
              textSize={TABLE_TYPOGRAPHY.cell.size}
              weight={TABLE_TYPOGRAPHY.cell.weight}
            >
              {source.importedQuantity}
            </Text>
          ),
        },
        {
          label: translateKey(BOD.vendor.labels.deliveryDate),
          value: (
            <Text
              textSize={TABLE_TYPOGRAPHY.cell.size}
              weight={TABLE_TYPOGRAPHY.cell.weight}
            >
              {formatDateISOToVN(source.deliveryDate)}
            </Text>
          ),
        },
      ]}
      action={
        onViewDetail ? (
          <Button onClick={() => onViewDetail(source.itemId)}>
            {translateKey(LOCALE_KEYS.common.viewDetails)}
          </Button>
        ) : undefined
      }
    />
  );
}
