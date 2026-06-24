import { useEffect, useState } from "react";
import { Button, BUTTON_VARIANTS } from "@/components/composite/button";
import { Modal, MODAL_WIDTH } from "@/components/composite/feedback/modal";
import { FormField } from "@/components/composite/form/form-field";
import { RichTextareaFormField } from "@/components/composite/form/rich-textarea-form-field";
import { DetailField, DetailGrid } from "@/components/composite/detail";
import {
  RichTextDisplay,
  RICH_TEXT_DISPLAY_VARIANTS,
} from "@/components/composite/rich-text-display";
import { INPUT_HEIGHTS } from "@/components/composite/input";
import { Text, TEXT_SIZES } from "@/components/typography/text";
import { type QcItemFormData } from "@/features/application/entities/qc";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import styles from "./QcItemEditModal.module.css";

type QcItemEditModalProps = {
  open: boolean;
  index: number;
  initialData: QcItemFormData;
  onSave: (data: QcItemFormData) => void;
  onClose: () => void;
  disabled?: boolean;
};

const QC = LOCALE_KEYS.application.qc;
const CK = LOCALE_KEYS.common;
const MSG = LOCALE_KEYS.messages;
const INV = LOCALE_KEYS.inventory;
const RD_SKETCH = LOCALE_KEYS.rd.sketch;

export function QcItemEditModal({
  open,
  index,
  initialData,
  onSave,
  onClose,
  disabled = false,
}: QcItemEditModalProps) {
  const [localData, setLocalData] = useState(initialData);
  const [showCloseConfirm, setShowCloseConfirm] = useState(false);
  const isDirty = JSON.stringify(localData) !== JSON.stringify(initialData);

  useEffect(() => {
    if (open) {
      setLocalData(initialData);
      setShowCloseConfirm(false);
    }
  }, [initialData, open]);

  function handlePassedQuantityChange(value: number) {
    const passed = Math.max(0, Math.min(value, localData.importedQuantity));
    setLocalData((prev) => ({
      ...prev,
      passedQuantity: passed,
      failedQuantity: prev.importedQuantity - passed,
    }));
  }

  function handleSave() {
    onSave(localData);
    onClose();
  }

  function handleRequestClose() {
    if (isDirty) {
      setShowCloseConfirm(true);
      return;
    }

    onClose();
  }

  return (
    <>
      <Modal
        open={open}
        onClose={handleRequestClose}
        title={`${translateKey(QC.labels.items)} #${index + 1}`}
        width={MODAL_WIDTH.lg}
        fullScreen
      >
        <div className={styles.form}>
          <DetailGrid>
            <DetailField
              label={translateKey(RD_SKETCH.labels.qualify)}
              value={
                <RichTextDisplay
                  html={localData.qualify}
                  variant={RICH_TEXT_DISPLAY_VARIANTS.detailField}
                  emptyFallback={translateKey(CK.noData)}
                />
              }
              useValueContainer={false}
              span={2}
            />
            <DetailField
              label={translateKey(INV.item.labels.code)}
              value={localData.code}
            />
            <DetailField
              label={translateKey(INV.item.labels.name)}
              value={localData.name}
            />
            <DetailField
              label={translateKey(QC.labels.importedQuantity)}
              value={localData.importedQuantity}
            />
            <DetailField
              label={translateKey(QC.labels.failedQuantity)}
              value={localData.failedQuantity}
            />
          </DetailGrid>

          <FormField
            id={`qc-item-edit-${index}-passedQuantity`}
            label={translateKey(QC.labels.passedQuantity)}
            type="number"
            min={0}
            max={localData.importedQuantity}
            value={localData.passedQuantity}
            onChange={(e) => handlePassedQuantityChange(Number(e.target.value))}
            inputHeight={INPUT_HEIGHTS.sm}
            fullWidth
            disabled={disabled}
          />

          <RichTextareaFormField
            id={`qc-item-edit-${index}-note`}
            label={translateKey(QC.labels.note)}
            value={localData.note ?? ""}
            onChange={(value) =>
              setLocalData((prev) => ({ ...prev, note: value }))
            }
            fullWidth
            toolbarWrap={true}
          />

          <div className={styles.footer}>
            <Button
              type="button"
              variant={BUTTON_VARIANTS.ghost}
              onClick={handleRequestClose}
              disabled={disabled}
            >
              {translateKey(MSG.system.cancel)}
            </Button>
            <Button type="button" onClick={handleSave} disabled={disabled}>
              {translateKey(CK.saveChanges)}
            </Button>
          </div>
        </div>
      </Modal>

      <Modal
        open={showCloseConfirm}
        onClose={() => setShowCloseConfirm(false)}
        title={translateKey(MSG.navigation.leaveWarningTitle)}
        width={MODAL_WIDTH.sm}
      >
        <div className={styles.confirmContent}>
          <Text textSize={TEXT_SIZES.sm}>
            {translateKey(MSG.navigation.leaveWarningMessage)}
          </Text>
          <div className={styles.confirmActions}>
            <Button
              type="button"
              variant={BUTTON_VARIANTS.ghost}
              onClick={() => setShowCloseConfirm(false)}
            >
              {translateKey(MSG.system.cancel)}
            </Button>
            <Button
              type="button"
              variant={BUTTON_VARIANTS.danger}
              onClick={() => {
                setShowCloseConfirm(false);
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
