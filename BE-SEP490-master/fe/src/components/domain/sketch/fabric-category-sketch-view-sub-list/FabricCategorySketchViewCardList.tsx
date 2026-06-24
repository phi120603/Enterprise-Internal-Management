import {
  TableCardList,
  TableItemCard,
} from "@/components/composite/table-card-list";
import { Button } from "@/components/composite/button";
import { Text } from "@/components/typography/text";
import { RichTextDisplay } from "@/components/composite/rich-text-display";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { type FabricCategorySketchUi } from "@/entities/sketch";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const CK = LOCALE_KEYS.common;
const TAG = LOCALE_KEYS.tag;
const RD = LOCALE_KEYS.rd;

type FabricCategorySketchViewCardListProps = {
  data: FabricCategorySketchUi[];
  loading?: boolean;
  onViewDetail?: (id: string) => void;
  disableViewDetail?: boolean;
};

export function FabricCategorySketchViewCardList({
  data,
  loading,
  onViewDetail,
  disableViewDetail = false,
}: FabricCategorySketchViewCardListProps) {
  return (
    <TableCardList
      data={data}
      loading={loading}
      emptyMessage={translateKey(CK.noData)}
      loadingMessage={translateKey(CK.loading)}
      renderCard={(item) => (
        <TableItemCard
          key={item.id}
          title={item.name}
          fields={[
            {
              label: translateKey(TAG.fabric.labels.code),
              value: (
                <Text
                  textSize={TABLE_TYPOGRAPHY.cell.size}
                  weight={TABLE_TYPOGRAPHY.cell.weight}
                >
                  {item.code}
                </Text>
              ),
            },
            {
              label: translateKey(TAG.fabric.labels.material),
              value: (
                <Text
                  textSize={TABLE_TYPOGRAPHY.cell.size}
                  weight={TABLE_TYPOGRAPHY.cell.weight}
                >
                  {item.material}
                </Text>
              ),
            },
            {
              label: translateKey(RD.sketch.labels.quantity),
              value: (
                <Text
                  textSize={TABLE_TYPOGRAPHY.cell.size}
                  weight={TABLE_TYPOGRAPHY.cell.weight}
                >
                  {item.quantity}
                </Text>
              ),
            },
            {
              label: translateKey(RD.sketch.labels.unit),
              value: (
                <Text
                  textSize={TABLE_TYPOGRAPHY.cell.size}
                  weight={TABLE_TYPOGRAPHY.cell.weight}
                >
                  {item.unit}
                </Text>
              ),
            },
            {
              label: translateKey(RD.sketch.labels.qualify),
              value: item.qualify ? (
                <RichTextDisplay html={item.qualify} />
              ) : (
                "—"
              ),
            },
            {
              label: translateKey(RD.sketch.labels.notes),
              value: item.note ? <RichTextDisplay html={item.note} /> : "—",
            },
          ]}
          action={
            <Button onClick={() => onViewDetail?.(item.id)} disabled={disableViewDetail}>
              {translateKey(CK.detailButton)}
            </Button>
          }
        />
      )}
    />
  );
}
