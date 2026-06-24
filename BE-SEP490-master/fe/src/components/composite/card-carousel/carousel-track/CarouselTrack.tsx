import styles from "./CarouselTrack.module.css";
import clsx from "clsx";

type CarouselTrackProps = {
  offset: number;
  gap: number;
  transition: boolean;
  onTransitionEnd: () => void;
  children: React.ReactNode;
};

export function CarouselTrack({
  offset,
  gap,
  transition,
  onTransitionEnd,
  children,
}: CarouselTrackProps) {
  return (
    <div
      className={clsx(styles.track, { [styles.transition]: transition })}
      style={{
        transform: `translateX(-${offset}px)`,
        gap: `0 ${gap}px`,
      }}
      onTransitionEnd={onTransitionEnd}
    >
      {children}
    </div>
  );
}
