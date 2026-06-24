import { type CollectionRow } from "@/entities/collection";
import { Button, BUTTON_VARIANTS } from "@/components/composite/button";
import { FormField } from "@/components/composite/form/form-field";
import { SelectFormField } from "@/components/composite/form/select-form-field";
import { type SelectOption } from "@/components/composite/select-field";
import { Modal, MODAL_WIDTH } from "@/components/composite/feedback/modal";
import { Text, TEXT_SIZES } from "@/components/typography/text";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { useModalFullScreen } from "@/hooks/ui/breakpoint";
import { useCollectionBulkCreateEditModal } from "@/features/rd/hooks/collection/useCollectionBulkCreateEditModal";
import styles from "./CollectionBulkCreateEditModal.module.css";

const CK = LOCALE_KEYS.common;
const RD = LOCALE_KEYS.rd;
const MSG = LOCALE_KEYS.messages;

type CollectionBulkCreateEditModalProps = {
  open: boolean;
  rowIndex: number;
  initialData: CollectionRow;
  planOptions: SelectOption<string>[];
  loadingPlans?: boolean;
  onSave: (rowIndex: number, data: CollectionRow) => void;
  onClose: () => void;
};

export function CollectionBulkCreateEditModal({
  open,
  rowIndex,
  initialData,
  planOptions,
  loadingPlans = false,
  onSave,
  onClose,
}: CollectionBulkCreateEditModalProps) {
  const {
    localData,
    errors,
    touched,
    showConfirm,
    setShowConfirm,
    handleChange,
    handleBlur,
    handleSave,
    handleRequestClose,
  } = useCollectionBulkCreateEditModal({
    initialData,
    rowIndex,
    onSave,
    onClose,
  });

  const isFullScreen = useModalFullScreen();

  return (
    <>
      <Modal
        open={open}
        onClose={handleRequestClose}
        title={`#${rowIndex + 1}`}
        fullScreen={isFullScreen}
        closeOnEscape={false}
        closeOnOverlayClick={false}
        width={MODAL_WIDTH.lg}
      >
        <div className={styles.form}>
          <SelectFormField<string>
            id={`collection-edit-${rowIndex}-planId`}
            label={translateKey(RD.collection.labels.plan)}
            options={planOptions}
            value={
              planOptions.find((o) => o.value === localData.planId) ?? null
            }
            onChange={(option) => handleChange("planId", option?.value ?? "")}
            error={touched.planId ? errors.planId : undefined}
            fullWidth
            selectProps={{
              onBlur: () => handleBlur("planId"),
              isLoading: loadingPlans,
              isDisabled: loadingPlans,
              noOptionsMessage: () =>
                translateKey(RD.collection.labels.noPlanOptions),
            }}
            required
          />
          <FormField
            id={`collection-edit-${rowIndex}-name`}
            label={translateKey(RD.collection.labels.name)}
            value={localData.name}
            onChange={(e) => handleChange("name", e.target.value)}
            onBlur={() => handleBlur("name")}
            error={touched.name ? errors.name : undefined}
            required
          />
          <FormField
            id={`collection-edit-${rowIndex}-code`}
            label={translateKey(RD.collection.labels.code)}
            value={localData.code}
            onChange={(e) => handleChange("code", e.target.value)}
            onBlur={() => handleBlur("code")}
            error={touched.code ? errors.code : undefined}
            required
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
