import { TableItemCard } from "@/components/composite/table-card-list";
import { Button } from "@/components/composite/button";
import { Text } from "@/components/typography/text";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { type ItemVendorSourceDomain } from "@/entities/item";
import { VENDOR_TYPE_UI } from "@/entities/vendor";
import { formatDateISOToVN, formatVnd } from "@/utils";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const INV = LOCALE_KEYS.inventory;
const CK = LOCALE_KEYS.common;

type ItemVendorSourceCardProps = {
  source: ItemVendorSourceDomain;
  onViewDetail?: (vendorId: string) => void;
  disableViewDetail?: boolean;
};

export function ItemVendorSourceCard({
  source,
  onViewDetail,
  disableViewDetail = false,
}: ItemVendorSourceCardProps) {
  return (
    <TableItemCard
      title={source.vendor.vendorName}
      fields={[
        {
          label: translateKey(INV.item.labels.vendorType),
          value: (
            <Text
              textSize={TABLE_TYPOGRAPHY.cell.size}
              weight={TABLE_TYPOGRAPHY.cell.weight}
            >
              {VENDOR_TYPE_UI[source.vendor.vendorType]}
            </Text>
          ),
        },
        {
          label: translateKey(INV.item.labels.price),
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
          label: translateKey(INV.item.labels.importedQuantity),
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
          label: translateKey(INV.item.labels.deliveryDate),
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
        <Button
          onClick={() => onViewDetail?.(source.vendor.vendorId)}
          disabled={disableViewDetail}
        >
          {translateKey(CK.viewDetails)}
        </Button>
      }
    />
  );
}
