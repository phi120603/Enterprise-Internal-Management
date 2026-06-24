import {
  type VendorDetailDomain,
  type VendorDetailUi,
} from "@/entities/vendor";
import { Card } from "@/components/ui/card";
import { DetailGrid, DetailField } from "@/components/composite/detail";
import { Text } from "@/components/typography/text";
import {
  RichTextDisplay,
  RICH_TEXT_DISPLAY_VARIANTS,
} from "@/components/composite/rich-text-display";
import { getVendorStatusTone } from "@/features/system/utils/vendor";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { VendorItemSourceSubList } from "./vendor-item-source-sub-list";
import { VendorRecordSubList } from "./vendor-record-sub-list";

type VendorDetailProps = {
  vendor: VendorDetailDomain;
  vendorUi: VendorDetailUi;
  canViewItemDetail?: boolean;
  canViewRecordDetail?: boolean;
};

const BOD = LOCALE_KEYS.bod;
const CK = LOCALE_KEYS.common;

export function VendorDetail({
  vendor,
  vendorUi,
  canViewItemDetail,
  canViewRecordDetail,
}: VendorDetailProps) {
  const { id: vendorId, itemSources, records } = vendor;
  const statusTone = getVendorStatusTone(vendorUi.status);

  return (
    <>
      <Card>
        <DetailGrid>
          <DetailField
            label={translateKey(BOD.vendor.labels.name)}
            value={vendorUi.name}
            span={2}
          />

          <DetailField
            label={translateKey(BOD.vendor.labels.type)}
            value={vendorUi.type}
          />

          <DetailField
            label={translateKey(BOD.vendor.labels.phone)}
            value={vendorUi.phone}
          />

          <DetailField
            label={translateKey(BOD.vendor.labels.address)}
            value={vendorUi.address}
            span={2}
          />

          <DetailField
            label={translateKey(BOD.vendor.labels.description)}
            useValueContainer={false}
            value={
              <RichTextDisplay
                html={vendorUi.description ?? ""}
                variant={RICH_TEXT_DISPLAY_VARIANTS.detailField}
                emptyFallback={translateKey(CK.noData)}
              />
            }
            span={2}
          />

          <DetailField
            label={translateKey(BOD.vendor.labels.status)}
            value={<Text tone={statusTone}>{vendorUi.status}</Text>}
          />

          <DetailField
            label={translateKey(BOD.vendor.labels.createdAt)}
            value={vendorUi.createdAt}
          />
        </DetailGrid>
      </Card>

      {canViewItemDetail !== false && (
        <Card title={translateKey(BOD.vendor.labels.itemSourcesSection)}>
          <VendorItemSourceSubList
            vendorId={vendorId}
            itemSources={itemSources}
          />
        </Card>
      )}

      {canViewRecordDetail !== false && (
        <Card title={translateKey(BOD.vendor.labels.recordsSection)}>
          <VendorRecordSubList vendorId={vendorId} records={records} />
        </Card>
      )}
    </>
  );
}
