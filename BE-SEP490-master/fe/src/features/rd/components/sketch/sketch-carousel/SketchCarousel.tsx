import { useNavigate } from "react-router-dom";
import { CardCarousel } from "@/components/composite/card-carousel";
import { Heading } from "@/components/typography/heading";
import { Text, TEXT_TONES } from "@/components/typography/text";
import { ROUTES } from "@/data/config/routing/routes";
import { SKETCH_STATUS_DOMAIN_TO_UI } from "@/entities/sketch";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { useLatestSketches } from "../../../hooks/sketch";
import { RdCardFallback } from "../../rd-card-fallback/RdCardFallback";
import styles from "./SketchCarousel.module.css";

export function SketchCarousel() {
  const navigate = useNavigate();
  const { sketches, loading } = useLatestSketches();

  if (loading) return null;

  if (sketches.length === 0) {
    return (
      <div className={styles.wrapper}>
        <Heading level={4}>
          {translateKey(LOCALE_KEYS.common.latestSketches)}
        </Heading>
        <Text tone={TEXT_TONES.muted}>
          {translateKey(LOCALE_KEYS.rd.sketch.errors.emptyList)}
        </Text>
      </div>
    );
  }

  const items = sketches.map((sketch) => ({
    id: sketch.id,
    title: sketch.name,
    image: sketch.imageUrl
      ? { src: sketch.imageUrl, alt: sketch.name }
      : undefined,
    fallback: (
      <RdCardFallback
        version={sketch.versionNo}
        status={SKETCH_STATUS_DOMAIN_TO_UI[sketch.status]}
      />
    ),
  }));

  return (
    <div className={styles.wrapper}>
      <Heading level={4}>
        {translateKey(LOCALE_KEYS.common.latestSketches)}
      </Heading>
      <CardCarousel
        items={items}
        onItemClick={(id) =>
          navigate(ROUTES.rd.sketchDetail.to(id), { state: { from: "home" } })
        }
      />
    </div>
  );
}
