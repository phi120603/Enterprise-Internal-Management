import { useState } from "react";
import { Button, BUTTON_VARIANTS } from "@/components/composite/button";
import { FormField } from "@/components/composite/form/form-field";
import { SelectFormField } from "@/components/composite/form/select-form-field";
import { RichTextareaFormField } from "@/components/composite/form/rich-textarea-form-field/RichTextareaFormField";
import { Modal, MODAL_WIDTH } from "@/components/composite/feedback/modal";
import { Text, TEXT_SIZES } from "@/components/typography/text";
import { type SelectOption } from "@/components/composite/select-field";
import { type FabricCategorySketchRow } from "@/entities/sketch";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { useModalFullScreen } from "@/hooks/ui/breakpoint";
import { useFabricCategorySketchEditModal } from "@/features/rd/hooks/sketch/useFabricCategorySketchEditModal";
import styles from "./FabricCategorySketchEditModal.module.css";

const CK = LOCALE_KEYS.common;
const RD = LOCALE_KEYS.rd;
const MSG = LOCALE_KEYS.messages;

type FabricCategorySketchEditModalProps = {
  open: boolean;
  rowIndex: number;
  initialData: FabricCategorySketchRow;
  onSave: (rowIndex: number, updatedRow: FabricCategorySketchRow) => void;
  onClose: () => void;
  fabricOptions: SelectOption<string>[];
  loadingFabrics?: boolean;
  disabled?: boolean;
};

export function FabricCategorySketchEditModal({
  open,
  rowIndex,
  initialData,
  onSave,
  onClose,
  fabricOptions,
  loadingFabrics = false,
  disabled = false,
}: FabricCategorySketchEditModalProps) {
  const {
    localData,
    errors,
    touched,
    handleFieldChange,
    handleBlur,
    handleSave,
  } = useFabricCategorySketchEditModal({
    initialData,
    rowIndex,
    onSave,
    onClose,
  });

  const [showConfirm, setShowConfirm] = useState(false);

  const isFullScreen = useModalFullScreen();
  const isDirty = JSON.stringify(localData) !== JSON.stringify(initialData);

  const handleRequestClose = () => {
    if (isDirty) {
      setShowConfirm(true);
    } else {
      onClose();
    }
  };

  const menuPortalTarget =
    typeof document !== "undefined" ? document.body : undefined;

  return (
    <>
      <Modal
        open={open}
        onClose={handleRequestClose}
        title={`${translateKey(RD.sketch.labels.fabricCategory)} #${rowIndex + 1}`}
        width={MODAL_WIDTH.lg}
        fullScreen={isFullScreen}
        closeOnEscape={false}
        closeOnOverlayClick={false}
      >
        <div className={styles.form}>
          <SelectFormField<string>
            id={`fabric-edit-${rowIndex}-fabricCategoryId`}
            label={translateKey(RD.sketch.labels.fabricCategory)}
            options={fabricOptions}
            value={
              fabricOptions.find(
                (o) => o.value === localData.fabricCategoryId,
              ) ?? null
            }
            onChange={(option) =>
              handleFieldChange("fabricCategoryId", option?.value ?? "")
            }
            error={
              touched.fabricCategoryId ? errors.fabricCategoryId : undefined
            }
            fullWidth
            selectProps={{
              placeholder: translateKey(
                RD.sketch.labels.selectFabricPlaceholder,
              ),
              onBlur: () => handleBlur("fabricCategoryId"),
              noOptionsMessage: () =>
                translateKey(RD.sketch.labels.noFabricOptions),
              isLoading: loadingFabrics,
              isDisabled: disabled || loadingFabrics,
              menuPortalTarget,
              menuPosition: "fixed",
            }}
            required
          />

          <FormField
            id={`fabric-edit-${rowIndex}-quantity`}
            label={translateKey(RD.sketch.labels.quantity)}
            value={localData.quantity}
            onChange={(e) => handleFieldChange("quantity", e.target.value)}
            onBlur={() => handleBlur("quantity")}
            error={touched.quantity ? errors.quantity : undefined}
            disabled={disabled}
            required
          />

          <FormField
            id={`fabric-edit-${rowIndex}-unit`}
            label={translateKey(RD.sketch.labels.unit)}
            value={localData.unit}
            onChange={(e) => handleFieldChange("unit", e.target.value)}
            onBlur={() => handleBlur("unit")}
            error={touched.unit ? errors.unit : undefined}
            disabled={disabled}
            required
          />

          <RichTextareaFormField
            id={`fabric-edit-${rowIndex}-qualify`}
            label={translateKey(RD.sketch.labels.qualify)}
            value={localData.qualify}
            onChange={(value) => handleFieldChange("qualify", value)}
            onBlur={() => handleBlur("qualify")}
            error={touched.qualify ? errors.qualify : undefined}
            maxLength={500}
            minHeight={100}
            maxHeight={250}
            toolbarWrap={true}
            fullWidth
          />

          <RichTextareaFormField
            id={`fabric-edit-${rowIndex}-note`}
            label={translateKey(RD.sketch.labels.notes)}
            value={localData.note}
            onChange={(value) => handleFieldChange("note", value)}
            onBlur={() => handleBlur("note")}
            error={touched.note ? errors.note : undefined}
            maxLength={500}
            minHeight={100}
            maxHeight={250}
            toolbarWrap={true}
            fullWidth
          />

          <div className={styles.footer}>
            <Button
              variant={BUTTON_VARIANTS.ghost}
              onClick={handleRequestClose}
              disabled={disabled}
            >
              {translateKey(MSG.system.cancel)}
            </Button>
            <Button onClick={handleSave} disabled={disabled}>
              {translateKey(CK.saveChanges)}
            </Button>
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
