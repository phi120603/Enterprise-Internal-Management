import { CARD_CAROUSEL } from "@/data/constants/ui/layout";

type CarouselBreakpointFlags = {
  isXs: boolean;
  isSm: boolean;
  isMd: boolean;
  isLg: boolean;
  isXl: boolean;
};

export function getCarouselSizing({
  isXs,
  isSm,
  isMd,
  isLg,
  isXl,
}: CarouselBreakpointFlags) {
  const itemWidth = isXs
    ? CARD_CAROUSEL.itemWidth.xs
    : isSm
      ? CARD_CAROUSEL.itemWidth.sm
      : isMd
        ? CARD_CAROUSEL.itemWidth.md
        : isLg
          ? CARD_CAROUSEL.itemWidth.lg
          : isXl
            ? CARD_CAROUSEL.itemWidth.xl
            : CARD_CAROUSEL.itemWidth.default;

  const gap = isXs
    ? CARD_CAROUSEL.gap.xs
    : isSm
      ? CARD_CAROUSEL.gap.sm
      : isMd
        ? CARD_CAROUSEL.gap.md
        : isLg
          ? CARD_CAROUSEL.gap.lg
          : isXl
            ? CARD_CAROUSEL.gap.xl
            : CARD_CAROUSEL.gap.default;

  return { itemWidth, gap };
}

export function createLoopItems<T>(items: T[], visibleCount: number) {
  const head = items.slice(0, visibleCount);
  const tail = items.slice(-visibleCount);

  return [...tail, ...items, ...head];
}
