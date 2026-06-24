import {
  TableCardList,
  TableItemCard,
} from "@/components/composite/table-card-list";
import { RichTextDisplay } from "@/components/composite/rich-text-display";
import { Link } from "@/components/ui/navigation/Link";
import { LINK_TEXT_SIZES } from "@/components/ui/navigation/Anchor";
import { ROUTES } from "@/data/config/routing/routes";
import { type FabricCategorySketchUi } from "@/features/tag/entities/fabric";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const CK = LOCALE_KEYS.common;
const TAG = LOCALE_KEYS.tag;

type FabricDetailSketchSubListCardProps = {
  data: FabricCategorySketchUi[];
  disableViewDetail?: boolean;
  detailNavigationState?: {
    from?: string;
    sketchId?: string;
    proposalId?: string;
  };
};

export function FabricDetailSketchSubListCard({
  data,
  disableViewDetail = false,
  detailNavigationState,
}: FabricDetailSketchSubListCardProps) {
  const detailHref =
    detailNavigationState?.from === "proposal" &&
    detailNavigationState.proposalId
      ? `${ROUTES.application.proposalDetail.to(detailNavigationState.proposalId)}?lookupBy=proposalId`
      : undefined;

  return (
    <TableCardList
      data={data}
      emptyMessage={translateKey(CK.noData)}
      loadingMessage={translateKey(CK.loading)}
      renderCard={(item, index) => (
        <TableItemCard
          key={item.id}
          title={item.name}
          fields={[
            {
              label: translateKey(CK.indexColumn),
              value: index + 1,
            },
            {
              label: translateKey(TAG.fabric.labels.sketchUnit),
              value: item.unit,
            },
            {
              label: translateKey(TAG.fabric.labels.sketchQuantity),
              value: item.quantity,
            },
            {
              label: translateKey(TAG.fabric.labels.sketchNote),
              value: <RichTextDisplay html={item.note} emptyFallback="-" />,
            },
          ]}
          action={
            <Link
              to={detailHref ?? ROUTES.rd.sketchDetail.to(item.id)}
              asButton
              disabled={disableViewDetail}
              textSize={LINK_TEXT_SIZES.sm}
              state={detailNavigationState}
              onClick={(e) => {
                if (disableViewDetail) e.preventDefault();
              }}
            >
              {translateKey(CK.detailButton)}
            </Link>
          }
        />
      )}
    />
  );
}
