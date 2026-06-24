import clsx from "clsx";

type CharCounterProps = {
  charCount: number;
  maxLength?: number;
  className?: string;
  dangerClassName?: string;
};

export function CharCounter({
  charCount,
  maxLength,
  className,
  dangerClassName,
}: CharCounterProps) {
  if (maxLength === undefined) return null;

  const isAtLimit = charCount > maxLength;

  return (
    <div
      className={clsx(className, isAtLimit && dangerClassName)}
      aria-live="polite"
    >
      {charCount}/{maxLength}
    </div>
  );
}
