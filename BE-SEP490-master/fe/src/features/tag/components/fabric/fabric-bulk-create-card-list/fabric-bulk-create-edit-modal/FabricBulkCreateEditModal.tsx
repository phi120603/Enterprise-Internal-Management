import { useState, useCallback } from "react";
import { Button, BUTTON_VARIANTS } from "@/components/composite/button";
import { FormField } from "@/components/composite/form/form-field";
import { RichTextareaFormField } from "@/components/composite/form/rich-textarea-form-field";
import { Modal, MODAL_WIDTH } from "@/components/composite/feedback/modal";
import { Text, TEXT_SIZES } from "@/components/typography/text";
import {
  type FabricRow,
  FABRIC_MAX_LENGTH,
} from "@/features/tag/entities/fabric";
import { type FieldErrors, type FieldTouched } from "@/types";
import { fabricValidators } from "@/features/tag/utils";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { useModalFullScreen } from "@/hooks/ui/breakpoint";
import styles from "./FabricBulkCreateEditModal.module.css";

const CK = LOCALE_KEYS.common;
const TAG = LOCALE_KEYS.tag;
const MSG = LOCALE_KEYS.messages;

type FabricBulkCreateEditModalProps = {
  open: boolean;
  rowIndex: number;
  initialData: FabricRow;
  onSave: (rowIndex: number, data: FabricRow) => void;
  onClose: () => void;
};

function validateAll(data: FabricRow): FieldErrors<FabricRow> {
  const errors: FieldErrors<FabricRow> = {};
  const fields = ["name", "code", "material", "note"] as const;
  for (const field of fields) {
    const validator = fabricValidators[field];
    if (validator) {
      const error = validator(String(data[field] ?? ""));
      if (error) errors[field] = error;
    }
  }
  return errors;
}

export function FabricBulkCreateEditModal({
  open,
  rowIndex,
  initialData,
  onSave,
  onClose,
}: FabricBulkCreateEditModalProps) {
  const [localData, setLocalData] = useState<FabricRow>(initialData);
  const [errors, setErrors] = useState<FieldErrors<FabricRow>>({});
  const [touched, setTouched] = useState<FieldTouched<FabricRow>>({});
  const [showConfirm, setShowConfirm] = useState(false);

  const isFullScreen = useModalFullScreen();

  const isDirty = JSON.stringify(localData) !== JSON.stringify(initialData);

  const handleChange = useCallback(
    (field: keyof FabricRow, value: string) => {
      setLocalData((prev) => ({ ...prev, [field]: value }));
      setErrors((prev) => {
        if (!touched[field]) return prev;
        const validator = fabricValidators[field];
        const error = validator ? validator(value) : undefined;
        const next = { ...prev };
        if (error) next[field] = error;
        else delete next[field];
        return next;
      });
    },
    [touched],
  );

  const handleBlur = useCallback(
    (field: keyof FabricRow) => {
      setTouched((prev) => ({ ...prev, [field]: true }));
      setErrors((prev) => {
        const validator = fabricValidators[field];
        const error = validator
          ? validator(String(localData[field] ?? ""))
          : undefined;
        const next = { ...prev };
        if (error) next[field] = error;
        else delete next[field];
        return next;
      });
    },
    [localData],
  );

  const handleSave = () => {
    const allErrors = validateAll(localData);
    setTouched({
      name: true,
      code: true,
      material: true,
      note: true,
    });
    setErrors(allErrors);
    if (Object.keys(allErrors).length === 0) {
      onSave(rowIndex, localData);
      onClose();
    }
  };

  const handleRequestClose = () => {
    if (isDirty) {
      setShowConfirm(true);
    } else {
      onClose();
    }
  };

  return (
    <>
      <Modal
        open={open}
        onClose={handleRequestClose}
        title={`#${rowIndex + 1}`}
        fullScreen={isFullScreen}
        closeOnEscape={false}
        closeOnOverlayClick={false}
      >
        <div className={styles.form}>
          <FormField
            id={`fabric-edit-${rowIndex}-name`}
            label={translateKey(TAG.fabric.labels.name)}
            value={localData.name}
            onChange={(e) => handleChange("name", e.target.value)}
            onBlur={() => handleBlur("name")}
            error={touched.name ? errors.name : undefined}
            maxLength={FABRIC_MAX_LENGTH.name}
            required
          />
          <FormField
            id={`fabric-edit-${rowIndex}-code`}
            label={translateKey(TAG.fabric.labels.code)}
            value={localData.code}
            onChange={(e) => handleChange("code", e.target.value)}
            onBlur={() => handleBlur("code")}
            error={touched.code ? errors.code : undefined}
            maxLength={FABRIC_MAX_LENGTH.code}
            required
          />
          <FormField
            id={`fabric-edit-${rowIndex}-material`}
            label={translateKey(TAG.fabric.labels.material)}
            value={localData.material}
            onChange={(e) => handleChange("material", e.target.value)}
            onBlur={() => handleBlur("material")}
            error={touched.material ? errors.material : undefined}
            maxLength={FABRIC_MAX_LENGTH.material}
            required
          />
          <RichTextareaFormField
            id={`fabric-edit-${rowIndex}-note`}
            label={translateKey(TAG.fabric.labels.notes)}
            value={localData.note}
            onChange={(value) => handleChange("note", value)}
            onBlur={() => handleBlur("note")}
            error={touched.note ? errors.note : undefined}
            minHeight={100}
            maxHeight={250}
            maxLength={FABRIC_MAX_LENGTH.note}
            toolbarWrap={true}
          />
          <div className={styles.footer}>
            <Button onClick={handleSave}>{translateKey(CK.saveChanges)}</Button>
          </div>
        </div>
      </Modal>

      <Modal
        open={showConfirm}
        onClose={() => setShowConfirm(false)}
        title={translateKey(MSG.navigation.leaveWarningTitle)}
        width={MODAL_WIDTH.sm}
      >
        <div className={styles.confirmContent}>
          <Text textSize={TEXT_SIZES.sm}>
            {translateKey(MSG.navigation.leaveWarningMessage)}
          </Text>
          <div className={styles.confirmActions}>
            <Button
              variant={BUTTON_VARIANTS.ghost}
              onClick={() => setShowConfirm(false)}
            >
              {translateKey(MSG.system.cancel)}
            </Button>
            <Button
              variant={BUTTON_VARIANTS.danger}
              onClick={() => {
                setShowConfirm(false);
                onClose();
              }}
            >
              {translateKey(MSG.navigation.leaveAction)}
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
