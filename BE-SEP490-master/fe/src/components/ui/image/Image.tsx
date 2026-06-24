import { useState } from "react";
import clsx from "clsx";
import styles from "./Image.module.css";

import defaultImage from "/images/default-image.jpg";

export const IMAGE_FIT = {
  cover: "fit_cover",
  contain: "fit_contain",
  fill: "fit_fill",
} as const;

export type ImageFit = (typeof IMAGE_FIT)[keyof typeof IMAGE_FIT];

export const IMAGE_RADIUS = {
  none: "radius_none",
  sm: "radius_sm",
  md: "radius_md",
  lg: "radius_lg",
  full: "radius_full",
} as const;

export type ImageRadius = (typeof IMAGE_RADIUS)[keyof typeof IMAGE_RADIUS];

type ImageProps = React.ImgHTMLAttributes<HTMLImageElement> & {
  fit?: ImageFit;
  radius?: ImageRadius;
  aspectRatio?: string;
  wrapperClassName?: string;
};

export function Image({
  src,
  alt,
  fit = IMAGE_FIT.cover,
  radius = IMAGE_RADIUS.none,
  aspectRatio,
  className,
  wrapperClassName,
  loading = "lazy",
  ...rest
}: ImageProps) {
  const [status, setStatus] = useState<"loading" | "loaded">("loading");

  return (
    <div
      className={clsx(styles.wrapper, styles[radius], wrapperClassName)}
      style={aspectRatio ? { aspectRatio } : undefined}
    >
      {status === "loading" && <div className={styles.skeleton} />}

      <img
        src={src || defaultImage}
        alt={alt}
        loading={loading}
        className={clsx(
          styles.image,
          styles[fit],
          status === "loaded" && styles.loaded,
          className,
        )}
        onLoad={() => setStatus("loaded")}
        onError={(e) => {
          (e.currentTarget as HTMLImageElement).src = defaultImage;
        }}
        {...rest}
      />
    </div>
  );
}
