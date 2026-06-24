import { Accordion } from "@/components/composite/accordion";
import { Card } from "@/components/ui/card";
import {
  SplitRow,
  SplitLeft,
  SplitRight,
} from "@/components/composite/split-row";
import { SketchInfoCard } from "@/components/domain/sketch/sketch-info-card";
import { SketchMetaCard } from "@/components/domain/sketch/sketch-meta-card";
import { FabricCategorySketchViewSubList } from "@/components/domain/sketch/fabric-category-sketch-view-sub-list";
import { type SketchDetailUi } from "@/entities/sketch";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/data/config/routing/routes";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { useDetailSubListCardView } from "@/hooks/ui";
import styles from "./SketchDetailAccordion.module.css";

type SketchDetailAccordionProps = {
  sketchUi: SketchDetailUi;
  canViewFabricDetail?: boolean;
  defaultOpen?: boolean;
  fabricDetailState?: {
    from?: string;
    sketchId?: string;
    proposalId?: string;
    returnPath?: string;
    returnText?: string;
  };
};

const RD = LOCALE_KEYS.rd;

export function SketchDetailAccordion({
  sketchUi,
  canViewFabricDetail = false,
  defaultOpen = true,
  fabricDetailState,
}: SketchDetailAccordionProps) {
  const navigate = useNavigate();
  const forceCardView = useDetailSubListCardView();

  function handleViewFabricDetail(id: string) {
    if (!canViewFabricDetail) return;

    navigate(ROUTES.fabricCategory.fabricDetail.to(id), {
      state: fabricDetailState ?? { from: "sketch", sketchId: sketchUi.id },
    });
  }

  return (
    <Accordion defaultOpenItems={defaultOpen ? ["sketch"] : []}>
      <Accordion.Item id="sketch">
        <Accordion.Trigger id="sketch">{sketchUi.name}</Accordion.Trigger>
        <Accordion.Content id="sketch">
          <div className={styles.content}>
            <SplitRow>
              <SplitLeft>
                <SketchInfoCard sketchUi={sketchUi} />
              </SplitLeft>

              <SplitRight>
                <SketchMetaCard
                  sketchUi={sketchUi}
                  imageUrl={sketchUi.imageUrl}
                />
              </SplitRight>
            </SplitRow>

            <Card
              className={styles.fullWidthCard}
              title={translateKey(RD.sketch.labels.fabricCategories)}
            >
              <FabricCategorySketchViewSubList
                fabrics={sketchUi.fabrics}
                onViewDetail={handleViewFabricDetail}
                disableViewDetail={!canViewFabricDetail}
                forceCardView={forceCardView}
                detailNavigationState={
                  fabricDetailState ?? { from: "sketch", sketchId: sketchUi.id }
                }
              />
            </Card>
          </div>
        </Accordion.Content>
      </Accordion.Item>
    </Accordion>
  );
}
