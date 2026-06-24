import { type SketchDetailUi } from "@/entities/sketch";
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
import { SketchInfoCard } from "@/components/domain/sketch/sketch-info-card";
import { SketchMetaCard } from "@/components/domain/sketch/sketch-meta-card";
import { FabricCategorySketchViewSubList } from "@/components/domain/sketch/fabric-category-sketch-view-sub-list";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/data/config/routing/routes";
import { useDetailSubListCardView } from "@/hooks/ui";

type SketchDetailProps = {
  sketchUi: SketchDetailUi;
  approvals?: Approval[];
  imageUrl?: string;
  canViewFabricDetail?: boolean;
  forceCardView?: boolean;
  fabricDetailState?: {
    from?: string;
    sketchId?: string;
    proposalId?: string;
  };
};

const RD = LOCALE_KEYS.rd;

export function SketchDetail({
  sketchUi,
  approvals,
  imageUrl,
  canViewFabricDetail = true,
  forceCardView,
  fabricDetailState,
}: SketchDetailProps) {
  const navigate = useNavigate();
  const shouldForceCardView = forceCardView ?? useDetailSubListCardView();

  function handleViewFabricDetail(id: string) {
    if (!canViewFabricDetail) return;

    navigate(ROUTES.fabricCategory.fabricDetail.to(id), {
      state: { from: "sketch", sketchId: sketchUi.id },
    });
  }
  return (
    <>
      <SplitRow>
        <SplitLeft>
          <SketchInfoCard sketchUi={sketchUi} />
        </SplitLeft>

        <SplitRight>
          <SketchMetaCard sketchUi={sketchUi} imageUrl={imageUrl} />
        </SplitRight>
      </SplitRow>

      <SplitRow>
        <SplitLeft>
          <Card title={translateKey(RD.sketch.labels.fabricCategories)}>
            <FabricCategorySketchViewSubList
              fabrics={sketchUi.fabrics}
              onViewDetail={handleViewFabricDetail}
              disableViewDetail={!canViewFabricDetail}
              forceCardView={shouldForceCardView}
              detailNavigationState={
                fabricDetailState ?? { from: "sketch", sketchId: sketchUi.id }
              }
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
