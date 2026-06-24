import clsx from "clsx";
import styles from "./DetailFieldValue.module.css";
import { INPUT_HEIGHTS, type InputHeight } from "@/components/composite/input";
import { TEXT_SIZES, type TextSize } from "../../../../typography/text";

type DetailFieldValueProps = {
  children: React.ReactNode;
  textSize?: TextSize;
  inputHeight?: InputHeight;
  fullWidth?: boolean;
  className?: string;
};

export function DetailFieldValue({
  children,
  textSize = TEXT_SIZES.base,
  inputHeight = INPUT_HEIGHTS.base,
  fullWidth = true,
  className,
}: DetailFieldValueProps) {
  return (
    <div
      className={clsx(
        styles.value,
        styles[textSize],
        styles[inputHeight],
        fullWidth && styles.fullWidth,
        className,
      )}
    >
      {children}
    </div>
  );
}
