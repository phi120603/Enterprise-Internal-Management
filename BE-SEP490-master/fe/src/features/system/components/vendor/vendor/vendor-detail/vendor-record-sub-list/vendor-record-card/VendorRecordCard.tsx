import { Button } from "@/components/composite/button";
import { TableItemCard } from "@/components/composite/table-card-list";
import { Text } from "@/components/typography/text";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { type VendorRecordDomain } from "@/entities/vendor";
import { APPLICATION_STATUS_DOMAIN_TO_UI } from "@/features/application/entities/application";
import { RECORD_TYPE_DOMAIN_TO_UI } from "@/features/application/entities/record";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { assertMapped, formatDateISOToVN } from "@/utils";

const BOD = LOCALE_KEYS.bod;

type VendorRecordCardProps = {
  record: VendorRecordDomain;
  onViewDetail?: (id: string) => void;
};

export function VendorRecordCard({
  record,
  onViewDetail,
}: VendorRecordCardProps) {
  return (
    <TableItemCard
      title={record.recordTitle}
      fields={[
        {
          label: translateKey(BOD.vendor.labels.recordType),
          value: (
            <Text
              textSize={TABLE_TYPOGRAPHY.cell.size}
              weight={TABLE_TYPOGRAPHY.cell.weight}
            >
              {assertMapped(
                RECORD_TYPE_DOMAIN_TO_UI[record.type],
                `Unknown record type: ${record.type}`,
              )}
            </Text>
          ),
        },
        {
          label: translateKey(BOD.vendor.labels.recordApplicationStatus),
          value: (
            <Text
              textSize={TABLE_TYPOGRAPHY.cell.size}
              weight={TABLE_TYPOGRAPHY.cell.weight}
            >
              {assertMapped(
                APPLICATION_STATUS_DOMAIN_TO_UI[record.applicationStatus],
                `Unknown application status: ${record.applicationStatus}`,
              )}
            </Text>
          ),
        },
        {
          label: translateKey(BOD.vendor.labels.recordCreatedAt),
          value: (
            <Text
              textSize={TABLE_TYPOGRAPHY.cell.size}
              weight={TABLE_TYPOGRAPHY.cell.weight}
            >
              {formatDateISOToVN(record.createdAt)}
            </Text>
          ),
        },
      ]}
      action={
        onViewDetail ? (
          <Button onClick={() => onViewDetail(record.recordId)}>
            {translateKey(LOCALE_KEYS.common.viewDetails)}
          </Button>
        ) : undefined
      }
    />
  );
}
