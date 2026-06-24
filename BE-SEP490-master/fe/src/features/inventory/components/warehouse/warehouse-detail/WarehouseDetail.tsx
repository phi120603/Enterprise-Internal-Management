import { type WarehouseDetailUi } from "@/entities/warehouse";
import { type ItemTableUi } from "@/entities/item";
import { Card } from "@/components/ui/card";
import { DetailGrid } from "@/components/composite/detail";
import { DetailField } from "@/components/composite/detail/detail-field/DetailField";
import {
  RichTextDisplay,
  RICH_TEXT_DISPLAY_VARIANTS,
} from "@/components/composite/rich-text-display";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { ItemTableSection } from "@/features/inventory/components/item";

const INV = LOCALE_KEYS.inventory;
const CK = LOCALE_KEYS.common;

type WarehouseDetailProps = {
  warehouseUi: WarehouseDetailUi;
  items: ItemTableUi[];
  itemTableTitle: string;
  onViewItemDetail?: (id: string) => void;
};

export function WarehouseDetail({
  warehouseUi,
  items,
  itemTableTitle,
  onViewItemDetail,
}: WarehouseDetailProps) {
  return (
    <>
      <Card>
        <DetailGrid>
          <DetailField
            label={translateKey(INV.warehouse.labels.name)}
            value={warehouseUi.name}
          />
          <DetailField
            label={translateKey(INV.warehouse.labels.createdAt)}
            value={warehouseUi.createdAt}
          />
          <DetailField
            label={translateKey(INV.warehouse.labels.warehouseType)}
            value={warehouseUi.warehouseType}
          />
          <DetailField
            label={translateKey(INV.warehouse.labels.description)}
            useValueContainer={false}
            value={
              <RichTextDisplay
                html={warehouseUi.description}
                variant={RICH_TEXT_DISPLAY_VARIANTS.detailField}
                emptyFallback={translateKey(CK.noData)}
              />
            }
            span={2}
          />
        </DetailGrid>
      </Card>

      <ItemTableSection
        title={itemTableTitle}
        items={items}
        onViewDetail={onViewItemDetail}
      />
    </>
  );
}
