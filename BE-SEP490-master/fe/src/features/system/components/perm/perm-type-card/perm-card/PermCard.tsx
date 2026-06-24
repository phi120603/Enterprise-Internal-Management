import { Card } from "@/components/ui/card";
import { Accordion } from "@/components/composite/accordion";
import { DetailGrid, DetailField } from "@/components/composite/detail";
import {
  RichTextDisplay,
  RICH_TEXT_DISPLAY_VARIANTS,
} from "@/components/composite/rich-text-display";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type PermTableUi } from "@/features/system/entities/perm";
import { PermDetailContent } from "./perm-detail-content";
import styles from "./PermCard.module.css";

type Props = {
  perm: PermTableUi;
  title?: string;
  isExpanded: boolean;
  onToggle: () => void;
  canView: boolean;
  canUpdate: boolean;
};

const PERM = LOCALE_KEYS.system.perm;

const DETAIL_ITEM_ID = "detail";

export function PermCard({
  perm,
  title,
  isExpanded,
  onToggle,
  canView,
  canUpdate,
}: Props) {
  const canViewDetail = canView;

  return (
    <Card
      id={`toc-perm-${perm.id}`}
      title={title ?? perm.name}
      headingLevel={3}
    >
      <div className={styles.content}>
        <DetailGrid>
          <DetailField
            label={translateKey(PERM.labels.description)}
            useValueContainer={false}
            span={2}
            value={
              <RichTextDisplay
                html={perm.description}
                variant={RICH_TEXT_DISPLAY_VARIANTS.detailField}
              />
            }
          />
        </DetailGrid>
        <Accordion
          openItems={isExpanded ? [DETAIL_ITEM_ID] : []}
          onOpenChange={onToggle}
          disabled={!canViewDetail}
        >
          <Accordion.Item id={DETAIL_ITEM_ID}>
            <Accordion.Trigger id={DETAIL_ITEM_ID}>
              {translateKey(PERM.actions.viewDetail)}
            </Accordion.Trigger>
            <Accordion.Content id={DETAIL_ITEM_ID}>
              {isExpanded && canViewDetail && (
                <PermDetailContent
                  permId={perm.id}
                  permName={perm.name}
                  permDescription={perm.description}
                  canUpdate={canUpdate}
                />
              )}
            </Accordion.Content>
          </Accordion.Item>
        </Accordion>
      </div>
    </Card>
  );
}
