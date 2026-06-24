import { type DraftDetailUi } from "@/entities/draft";
import { type Approval } from "@/entities/approval";
import { ApplicationApprovalSection } from "@/components/domain/application/application-approval-section";
import { Card } from "@/components/ui/card";
import {
  SplitRow,
  SplitLeft,
  SplitRight,
} from "@/components/composite/split-row";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { DraftInfoCard } from "@/components/domain/draft/draft-info-card";
import { DraftMetaCard } from "@/components/domain/draft/draft-meta-card";
import { SketchSubList } from "@/components/domain/sketch/sketch-sub-list";

type DraftDetailProps = {
  draftUi: DraftDetailUi;
  approvals?: Approval[];
  imageUrl?: string;
  onViewSketchDetail?: (id: string) => void;
  canViewSketchDetail?: boolean;
  canCreateTechnicalSketch?: boolean;
};

const RD = LOCALE_KEYS.rd;

export function DraftDetail({
  draftUi: draft,
  approvals,
  imageUrl,
  onViewSketchDetail,
  canViewSketchDetail = true,
  canCreateTechnicalSketch = true,
}: DraftDetailProps) {
  return (
    <>
      <SplitRow>
        <SplitLeft>
          <DraftInfoCard draftUi={draft} />
        </SplitLeft>

        <SplitRight>
          <DraftMetaCard draftUi={draft} imageUrl={imageUrl} />
        </SplitRight>
      </SplitRow>

      <SplitRow>
        <SplitLeft>
          <Card title={translateKey(RD.draft.sections.sketches)}>
            <SketchSubList
              sketches={draft.sketches}
              draftId={draft.id}
              draftName={draft.name}
              draftStatus={draft.status}
              disableViewDetail={!canViewSketchDetail}
              disableCreateSketch={!canCreateTechnicalSketch}
              onViewDetail={onViewSketchDetail}
            />
          </Card>
        </SplitLeft>
      </SplitRow>

      {approvals && approvals.length > 0 && (
        <SplitRow>
          <SplitLeft>
            <ApplicationApprovalSection approvals={approvals} />
          </SplitLeft>
        </SplitRow>
      )}
    </>
  );
}
