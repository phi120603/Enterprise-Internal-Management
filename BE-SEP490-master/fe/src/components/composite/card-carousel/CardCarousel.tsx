import { useMemo, useRef, useState } from "react";
import { Card } from "../../ui/card";
import { Image } from "../../ui/image";
import { useCarousel } from "./useCarousel";
import { createLoopItems, getCarouselSizing } from "./carousel.util";
import { CarouselTrack } from "./carousel-track";
import { CarouselArrow } from "./carousel-arrow";
import styles from "./CardCarousel.module.css";
import { useBreakpoint, useElementWidth } from "@/hooks/ui";
import { Alert, ALERT_VARIANTS } from "../feedback/alert/Alert";
import { Heading } from "../../typography/heading";

export type CardCarouselItem = {
  id: string;
  title: string;
  image?: {
    src: string;
    alt?: string;
  };
  fallback?: React.ReactNode;
};

function ItemImage({ item }: { item: CardCarouselItem }) {
  const [errored, setErrored] = useState(false);

  if (!item.image || errored) {
    return <div className={styles.imageFallback}>{item.fallback ?? null}</div>;
  }

  return (
    <Image
      src={item.image.src}
      alt={item.image.alt ?? item.title}
      aspectRatio="4/3"
      className={styles.image}
      onError={() => setErrored(true)}
    />
  );
}

type CardCarouselProps = {
  items: CardCarouselItem[];
  autoPlay?: boolean;
  intervalMs?: number;
  onItemClick?: (id: string) => void;
};

export function CardCarousel({
  items,
  autoPlay = true,
  intervalMs = 3000,
  onItemClick,
}: CardCarouselProps) {
  // Breakpoints for responsive sizing (hooks must be called before any early return)
  const isXs = useBreakpoint("xs"); // < 480px
  const isSm = useBreakpoint("sm"); // < 640px
  const isMd = useBreakpoint("md"); // < 768px
  const isLg = useBreakpoint("lg"); // < 1024px — always shows 2 cards
  const isXl = useBreakpoint("xl"); // < 1280px — always shows 2 cards

  // Variables (responsive)
  const { itemWidth: ITEM_WIDTH, gap: GAP } = getCarouselSizing({
    isXs,
    isSm,
    isMd,
    isLg,
    isXl,
  });

  const effectiveCardWidth = ITEM_WIDTH + GAP;
  const { ref: containerRef, width: viewportWrapperWidth } =
    useElementWidth<HTMLDivElement>();

  const rawVisibleCount = Math.max(
    1,
    Math.floor(viewportWrapperWidth / effectiveCardWidth),
  );
  const canLoop = items.length > rawVisibleCount;
  const visibleCount = Math.min(items.length, rawVisibleCount);

  // Duplicate items for seamless looping
  const cloned = useMemo(
    () => createLoopItems(items, visibleCount),
    [items, visibleCount],
  );

  const isAutoPlayEnabled = autoPlay && items.length > visibleCount;

  const { index, transition, next, prev, setIsPaused, handleTransitionEnd } =
    useCarousel({
      length: items.length,
      visibleCount,
      autoPlay: isAutoPlayEnabled,
      intervalMs,
    });

  // Ref to track hover state for pausing autoplay
  const hoverCountRef = useRef(0);

  if (items.length === 0) {
    return <Alert variant={ALERT_VARIANTS.warning}>No items to display</Alert>;
  }

  // Calculate offset for centering active card
  const isEven = visibleCount % 2 === 0;
  const parityShift = isEven ? effectiveCardWidth / 2 : 0;

  // The total width of the visible area (Cards + its inter-card gaps and half outer gaps = 1 full gap)
  const viewportWidth = visibleCount * (ITEM_WIDTH + GAP);

  // The offset is calculated to center the active card in the viewport
  const offset =
    index * effectiveCardWidth +
    ITEM_WIDTH / 2 -
    viewportWidth / 2 -
    parityShift;

  const handleHoverStart = () => {
    hoverCountRef.current += 1;
    setIsPaused(true);
  };

  const handleHoverEnd = () => {
    hoverCountRef.current -= 1;
    if (hoverCountRef.current <= 0) {
      hoverCountRef.current = 0;
      setIsPaused(false);
    }
  };

  return (
    <Card className={styles.container}>
      {canLoop && (
        <CarouselArrow
          direction="left"
          onClick={prev}
          onMouseEnter={handleHoverStart}
          onMouseLeave={handleHoverEnd}
        />
      )}

      <div ref={containerRef} className={styles.viewportWrapper}>
        <div
          className={styles.viewport}
          style={{ width: `${viewportWidth}px`, padding: `12px 0` }}
        >
          <CarouselTrack
            offset={offset}
            gap={GAP}
            transition={transition}
            onTransitionEnd={handleTransitionEnd}
          >
            {cloned.map((item, i) => (
              <div
                key={item.id + "-" + i}
                className={styles.item}
                onClick={() => onItemClick?.(item.id)}
              >
                <Card
                  className={styles.card}
                  onMouseEnter={handleHoverStart}
                  onMouseLeave={handleHoverEnd}
                  hoverable
                  style={{
                    width: `${ITEM_WIDTH}px`,
                    flex: `0 0 ${ITEM_WIDTH}px`,
                    boxSizing: "border-box",
                  }}
                >
                  <div className={styles.imageWrapper}>
                    <ItemImage item={item} />
                  </div>

                  <Heading level={5} className={styles.cardTitle}>
                    {item.title}
                  </Heading>
                </Card>
              </div>
            ))}
          </CarouselTrack>
        </div>
      </div>

      {canLoop && (
        <CarouselArrow
          direction="right"
          onClick={next}
          onMouseEnter={handleHoverStart}
          onMouseLeave={handleHoverEnd}
        />
      )}
    </Card>
  );
}
