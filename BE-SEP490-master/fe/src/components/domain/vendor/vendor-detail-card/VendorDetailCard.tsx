import { type VendorTableUi } from "@/entities/vendor";
import { Card } from "@/components/ui/card";
import { DetailGrid, DetailField } from "@/components/composite/detail";
import {
  RichTextDisplay,
  RICH_TEXT_DISPLAY_VARIANTS,
} from "@/components/composite/rich-text-display";
import { Heading } from "@/components/typography/heading";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const CK = LOCALE_KEYS.common;
const VENDOR = LOCALE_KEYS.bod.vendor;

type VendorDetailCardProps = {
  vendor: VendorTableUi;
  title?: string;
};

export function VendorDetailCard({ vendor, title }: VendorDetailCardProps) {
  return (
    <Card>
      {title && <Heading level={3}>{title}</Heading>}
      <DetailGrid>
        <DetailField
          label={translateKey(VENDOR.labels.name)}
          value={vendor.name}
          span={2}
        />
        <DetailField
          label={translateKey(VENDOR.labels.phone)}
          value={vendor.phone}
        />
        <DetailField
          label={translateKey(VENDOR.labels.type)}
          value={vendor.type}
        />
        <DetailField
          label={translateKey(VENDOR.labels.address)}
          value={vendor.address}
          span={2}
        />
        {vendor.description && (
          <DetailField
            label={translateKey(VENDOR.labels.description)}
            useValueContainer={false}
            value={
              <RichTextDisplay
                html={vendor.description}
                variant={RICH_TEXT_DISPLAY_VARIANTS.detailField}
                emptyFallback={translateKey(CK.noData)}
              />
            }
            span={2}
          />
        )}
      </DetailGrid>
    </Card>
  );
}
