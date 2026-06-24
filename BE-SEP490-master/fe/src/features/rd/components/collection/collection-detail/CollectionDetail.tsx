import { type CollectionDetailUi } from "@/entities/collection";
import { Card } from "@/components/ui/card";
import { DetailGrid } from "@/components/composite/detail";
import { DetailField } from "@/components/composite/detail/detail-field/DetailField";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { DraftSubList } from "../../draft/draft-sub-list";

type CollectionDetailProps = {
  collectionUi: CollectionDetailUi;
  onViewDraftDetail?: (id: string) => void;
  canViewDraftDetail?: boolean;
  canCreateDraft?: boolean;
};

const RD = LOCALE_KEYS.rd;

export function CollectionDetail({
  collectionUi,
  onViewDraftDetail,
  canViewDraftDetail = true,
  canCreateDraft = true,
}: CollectionDetailProps) {
  return (
    <>
      <Card>
        <DetailGrid>
          <DetailField
            label={translateKey(RD.collection.labels.name)}
            value={collectionUi.name}
            span={2}
          />
          <DetailField
            label={translateKey(RD.collection.labels.code)}
            value={collectionUi.code}
          />
          <DetailField
            label={translateKey(RD.collection.labels.plan)}
            value={collectionUi.plan.planName}
          />
          <DetailField
            label={translateKey(RD.collection.labels.createBy)}
            value={collectionUi.createBy.fullName}
          />
          <DetailField
            label={translateKey(RD.collection.labels.createAt)}
            value={collectionUi.createAt}
          />
          <DetailField
            label={translateKey(RD.collection.labels.updateAt)}
            value={collectionUi.updateAt}
          />
        </DetailGrid>
      </Card>

      <Card title={translateKey(RD.collection.sections.drafts)}>
        <DraftSubList
          drafts={collectionUi.drafts}
          collectionId={collectionUi.id}
          collectionName={collectionUi.name}
          onViewDetail={onViewDraftDetail}
          disableViewDetail={!canViewDraftDetail}
          disableCreateDraft={!canCreateDraft}
          useDetailCardBreakpoint
        />
      </Card>
    </>
  );
}
