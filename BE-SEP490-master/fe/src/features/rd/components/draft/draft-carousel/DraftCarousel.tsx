import { useNavigate } from "react-router-dom";
import { CardCarousel } from "@/components/composite/card-carousel";
import { Heading } from "@/components/typography/heading";
import { Text, TEXT_TONES } from "@/components/typography/text";
import { ROUTES } from "@/data/config/routing/routes";
import { DRAFT_STATUS_DOMAIN_TO_UI } from "@/entities/draft";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { useLatestDrafts } from "../../../hooks/draft";
import { RdCardFallback } from "../../rd-card-fallback/RdCardFallback";
import styles from "./DraftCarousel.module.css";

export function DraftCarousel() {
  const navigate = useNavigate();
  const { drafts, loading } = useLatestDrafts();

  if (loading) return null;

  if (drafts.length === 0) {
    return (
      <div className={styles.wrapper}>
        <Heading level={4}>
          {translateKey(LOCALE_KEYS.common.latestDrafts)}
        </Heading>
        <Text tone={TEXT_TONES.muted}>
          {translateKey(LOCALE_KEYS.rd.draft.errors.emptyList)}
        </Text>
      </div>
    );
  }

  const items = drafts.map((draft) => ({
    id: draft.id,
    title: draft.name,
    image: draft.imageUrl
      ? { src: draft.imageUrl, alt: draft.name }
      : undefined,
    fallback: (
      <RdCardFallback
        version={draft.version}
        status={DRAFT_STATUS_DOMAIN_TO_UI[draft.status]}
      />
    ),
  }));

  return (
    <div className={styles.wrapper}>
      <Heading level={4}>
        {translateKey(LOCALE_KEYS.common.latestDrafts)}
      </Heading>
      <CardCarousel
        items={items}
        onItemClick={(id) =>
          navigate(ROUTES.rd.draftDetail.to(id), { state: { from: "home" } })
        }
      />
    </div>
  );
}
