import { forwardRef } from "react";
import { type TextareaHTMLAttributes } from "react";
import clsx from "clsx";
import styles from "./Textarea.module.css";
import { Label } from "../label";
import {
  Message,
  MESSAGE_VARIANTS,
} from "../../composite/feedback/message/Message";

export const TEXTAREA_VARIANTS = {
  default: "default",
  success: "success",
  danger: "danger",
} as const;

export type TextareaVariant =
  (typeof TEXTAREA_VARIANTS)[keyof typeof TEXTAREA_VARIANTS];

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  variant?: TextareaVariant;
  label?: string;
  error?: string;
};

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea(
    { variant = TEXTAREA_VARIANTS.default, label, error, className, ...props },
    ref,
  ) {
    return (
      <div className={styles.wrapper}>
        {label && (
          <Label htmlFor={props.id} required={props.required}>
            {label}
          </Label>
        )}

        <textarea
          ref={ref}
          id={props.id}
          className={clsx(
            styles.textarea,
            styles[`variant_${variant}`],
            {
              [styles.errorState]: !!error,
            },
            className,
          )}
          {...props}
        />

        {error && <Message variant={MESSAGE_VARIANTS.error}>{error}</Message>}
      </div>
    );
  },
);
