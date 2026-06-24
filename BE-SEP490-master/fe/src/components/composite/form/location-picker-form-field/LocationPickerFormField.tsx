import { useCallback, useRef, forwardRef } from "react";
import clsx from "clsx";
import { useGlobalModal } from "@/app/providers/global-modal-provider/GlobalModalProvider";
import { MODAL_WIDTH } from "@/components/composite/feedback/modal";
import { FormField } from "@/components/composite/form/form-field/FormField";
import { Button, BUTTON_VARIANTS } from "@/components/composite/button";
import { Icon, ICON_KEYS } from "@/components/ui/icon";
import { Input, type InputProps } from "@/components/composite/input";
import { type InputHTMLAttributes } from "react";
import { LocationPickerContent } from "./location-picker-content/LocationPickerContent";
import styles from "./LocationPickerFormField.module.css";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

export type LocationPickerFormFieldProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "onChange"
> & {
  id: string;
  label?: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  error?: string;
  required?: boolean;
  span?: 1 | 2;
  maxLength?: number;
};

export function LocationPickerFormField({
  id,
  label,
  value,
  onChange,
  onBlur,
  error,
  required,
  span = 1,
  maxLength,
  ...inputProps
}: LocationPickerFormFieldProps) {
  const { openModal, closeModal } = useGlobalModal();

  const handleOpenPicker = useCallback(() => {
    openModal({
      title: translateKey(LOCALE_KEYS.common.locationPicker.modalTitle),
      width: MODAL_WIDTH.xl,
      closeOnOverlayClick: false,
      content: (
        <LocationPickerContent
          initialAddress={value}
          onSelect={(address) => {
            onChange(address);
            closeModal();
          }}
          onCancel={closeModal}
        />
      ),
    });
  }, [openModal, closeModal, onChange, value]);

  // Keep latest callback in a ref so the stable InputComponent below never
  // needs to be recreated (avoids unmount/remount and focus loss on each keystroke).
  const handleOpenPickerRef = useRef(handleOpenPicker);
  handleOpenPickerRef.current = handleOpenPicker;

  const StableLocationInput = useRef(
    forwardRef<HTMLInputElement, InputProps>(({ className, ...props }, ref) => (
      <div className={styles.inputWrapper}>
        <Input {...props} ref={ref} className={clsx(className, styles.input)} />
        <Button
          type="button"
          icon
          variant={BUTTON_VARIANTS.ghost}
          shadow={false}
          className={styles.pinButton}
          onClick={() => handleOpenPickerRef.current()}
          title={translateKey(LOCALE_KEYS.common.locationPicker.triggerTooltip)}
        >
          <Icon name={ICON_KEYS.locationPin} className={styles.pinIcon} />
        </Button>
      </div>
    )),
  ).current;

  return (
    <FormField
      id={id}
      label={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onBlur={onBlur}
      error={error}
      required={required}
      maxLength={maxLength}
      span={span}
      fullWidth
      inputComponent={StableLocationInput}
      {...inputProps}
    />
  );
}
