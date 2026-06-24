import React, { forwardRef } from "react";
import { Heading } from "../../typography/heading";
import { TEXT_WEIGHTS } from "../../typography/text";
import styles from "./Card.module.css";
import clsx from "clsx";

export const CARD_HEIGHT = {
  auto: "auto",
  full: "full",
} as const;

export type CardHeight = (typeof CARD_HEIGHT)[keyof typeof CARD_HEIGHT];

type CardProps = {
  title?: React.ReactNode;
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
  hoverable?: boolean;
  height?: CardHeight;
} & Omit<React.HTMLAttributes<HTMLDivElement>, "title">;

export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      title,
      headingLevel = 1,
      hoverable = false,
      children,
      height = CARD_HEIGHT.auto,
      className,
      ...rest
    },
    ref,
  ) => {
    return (
      <div
        ref={ref}
        className={clsx(
          styles.card,
          hoverable && styles.hoverable,
          height === CARD_HEIGHT.full && styles.fullHeight,
          className,
        )}
        {...rest}
      >
        {title && (
          <Heading
            level={headingLevel}
            weight={TEXT_WEIGHTS.semibold}
            className={styles.title}
          >
            {title}
          </Heading>
        )}

        {children}
      </div>
    );
  },
);

Card.displayName = "Card";
