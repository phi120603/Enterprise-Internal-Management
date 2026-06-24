import { Card } from "@/components/ui/card";
import { DetailGrid } from "@/components/composite/detail";
import { DetailField } from "@/components/composite/detail/detail-field/DetailField";
import { RichTextDisplay } from "@/components/composite/rich-text-display";
import { type ProjectDetailUi } from "../../../entities/project";
import styles from "./ProjectDetail.module.css";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

type ProjectDetailProps = {
  projectUi: ProjectDetailUi;
};

const PROJECT = LOCALE_KEYS.planning.project;

export function ProjectDetail({ projectUi }: ProjectDetailProps) {
  return (
    <div className={styles.container}>
      <Card>
        <DetailGrid>
          <DetailField
            label={translateKey(PROJECT.labels.name)}
            value={projectUi.name}
            span={2}
          />
          <DetailField
            label={translateKey(PROJECT.labels.createdTime)}
            value={projectUi.createdTime}
            span={2}
          />
          <DetailField
            label={translateKey(PROJECT.labels.description)}
            value={<RichTextDisplay html={projectUi.description} />}
            span={2}
          />
        </DetailGrid>
      </Card>
    </div>
  );
}
