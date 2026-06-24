import {
  type ItemDetailUi,
  type ItemVendorSourceDomain,
  type ItemOutboundDomain,
} from "@/entities/item";
import {
  SplitLeft,
  SplitRight,
  SplitRow,
} from "@/components/composite/split-row";
import { Accordion } from "@/components/composite/accordion";
import { Card, CARD_HEIGHT } from "@/components/ui/card";
import { DetailGrid } from "@/components/composite/detail";
import { DetailField } from "@/components/composite/detail/detail-field/DetailField";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { ImageCard } from "@/components/composite/image-card";
import { Text } from "@/components/typography/text";
import { getItemStatusTone } from "@/features/inventory/utils";
import { ItemVendorSourceSubList } from "./item-vendor-source-sub-list";
import { ItemOutboundSubList } from "./item-outbound-sub-list";
import {
  RichTextDisplay,
  RICH_TEXT_DISPLAY_VARIANTS,
} from "@/components/composite/rich-text-display";
import { APP_CONFIG } from "@/data/config/app.config";
import styles from "./ItemDetail.module.css";

const CK = LOCALE_KEYS.common;
const INV = LOCALE_KEYS.inventory;

type ItemDetailProps = {
  itemUi: ItemDetailUi;
  vendorSources: ItemVendorSourceDomain[];
  sampleVendorSources: ItemVendorSourceDomain[];
  itemOutbounds: ItemOutboundDomain[];
  sampleItemOutbounds: ItemOutboundDomain[];
  onViewVendorDetail?: (vendorId: string) => void;
  onViewOutboundDetail?: (outboundNoteId: string) => void;
  disableViewVendorDetail?: boolean;
  disableViewOutboundDetail?: boolean;
};

export function ItemDetail({
  itemUi,
  vendorSources,
  sampleVendorSources,
  itemOutbounds,
  sampleItemOutbounds,
  onViewVendorDetail,
  onViewOutboundDetail,
  disableViewVendorDetail = false,
  disableViewOutboundDetail = false,
}: ItemDetailProps) {
  const statusTone = getItemStatusTone(itemUi.itemStatus);

  return (
    <>
      <SplitRow>
        <SplitLeft>
          <Card>
            <DetailGrid>
              <DetailField
                label={translateKey(INV.item.labels.code)}
                value={itemUi.code}
              />
              <DetailField
                label={translateKey(INV.item.labels.skuCode)}
                value={itemUi.skuCode}
              />
              <DetailField
                label={translateKey(INV.item.labels.name)}
                value={itemUi.name}
                span={2}
              />
              <DetailField
                label={translateKey(INV.item.labels.quantity)}
                value={String(itemUi.quantity)}
              />
              <DetailField
                label={translateKey(INV.item.labels.sampleQuantity)}
                value={String(itemUi.sampleQuantity)}
              />
              <DetailField
                label={translateKey(INV.item.labels.weightedAverage)}
                value={itemUi.weightedAverage}
              />
              <DetailField
                label={translateKey(INV.item.labels.warehouseName)}
                value={itemUi.warehouseName}
              />
              <DetailField
                label={translateKey(INV.item.labels.itemCategory)}
                value={itemUi.itemCategory}
              />
              <DetailField
                label={translateKey(INV.item.labels.itemStatus)}
                value={<Text tone={statusTone}>{itemUi.itemStatus}</Text>}
              />
              <DetailField
                label={translateKey(INV.item.labels.lastUpdated)}
                value={itemUi.lastUpdatedAt}
              />
              <DetailField
                label={translateKey(INV.item.labels.description)}
                useValueContainer={false}
                value={
                  <RichTextDisplay
                    html={itemUi.description}
                    variant={RICH_TEXT_DISPLAY_VARIANTS.detailField}
                    emptyFallback={translateKey(CK.noData)}
                  />
                }
                span={2}
              />
            </DetailGrid>
          </Card>
        </SplitLeft>
        <SplitRight>
          <ImageCard
            title={translateKey(CK.image)}
            src={itemUi.imageUrl}
            alt={itemUi.name}
            height={CARD_HEIGHT.full}
          />
        </SplitRight>{" "}
      </SplitRow>

      <Accordion
        defaultOpenItems={
          APP_CONFIG.ui.accordion.itemDetailSampleDefaultOpen
            ? ["sample-item"]
            : []
        }
      >
        <Accordion.Item id="sample-item">
          <Accordion.Trigger id="sample-item">
            {translateKey(INV.item.labels.sampleSection)}
          </Accordion.Trigger>
          <Accordion.Content id="sample-item">
            <div className={styles.sampleAccordionContent}>
              <Card title={translateKey(INV.item.labels.sampleItemDetail)}>
                <DetailGrid>
                  <DetailField
                    label={translateKey(INV.item.labels.sampleQuantity)}
                    value={String(itemUi.sampleQuantity)}
                  />
                </DetailGrid>
              </Card>

              <Card title={translateKey(INV.item.labels.sampleVendorSources)}>
                <ItemVendorSourceSubList
                  vendorSources={sampleVendorSources}
                  onViewDetail={onViewVendorDetail}
                  disableViewDetail={disableViewVendorDetail}
                />
              </Card>

              <Card title={translateKey(INV.item.labels.sampleItemOutbounds)}>
                <ItemOutboundSubList
                  itemOutbounds={sampleItemOutbounds}
                  onViewDetail={onViewOutboundDetail}
                  disableViewDetail={disableViewOutboundDetail}
                />
              </Card>
            </div>
          </Accordion.Content>
        </Accordion.Item>
      </Accordion>

      <Card title={translateKey(INV.item.labels.vendorSources)}>
        <ItemVendorSourceSubList
          vendorSources={vendorSources}
          onViewDetail={onViewVendorDetail}
          disableViewDetail={disableViewVendorDetail}
        />
      </Card>

      <Card title={translateKey(INV.item.labels.itemOutbounds)}>
        <ItemOutboundSubList
          itemOutbounds={itemOutbounds}
          onViewDetail={onViewOutboundDetail}
          disableViewDetail={disableViewOutboundDetail}
        />
      </Card>
    </>
  );
}
