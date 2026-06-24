import { Image, IMAGE_FIT, IMAGE_RADIUS } from "../../ui/image";

type LogoProps = {
  alt: string;
  src: string;
  aspectRatio?: string;
  className?: string;
  wrapperClassName?: string;
};

export function Logo({
  alt,
  src,
  aspectRatio = "4 / 1",
  className,
  wrapperClassName,
}: LogoProps) {
  return (
    <Image
      src={src}
      alt={alt}
      fit={IMAGE_FIT.contain}
      radius={IMAGE_RADIUS.none}
      aspectRatio={aspectRatio}
      className={className}
      wrapperClassName={wrapperClassName}
    />
  );
}
